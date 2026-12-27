import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { feedObjectiveModel, objectiveDisplayText } from '../dist/hud.js';

const load = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = load('../dist/app.js');
const css = load('../dist/hud.css');
const portraits = load('../dist/portraits.js');

function section(start, end) {
  const a = app.indexOf(start), b = app.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a);
  return app.slice(a, b);
}
const rowBuilder = section('function killDisplayText(', 'const ANNOUNCE_BANNERS=') + section('function feedFace(', 'function showKillBanner(');
const handling = section("if(['kill','tower','monster'].includes(e.type)){", "    if(e.type==='kill'){playKillSound");
function scene(playerTeam = 'blue') {
  let now = 0, scheduled = [];
  const feed = {
    children: [],
    get firstElementChild() { return this.children[0]; },
    get lastChild() { return this.children.at(-1); },
    append(row) { this.children.push(row); row.parentElement = this; },
    prepend(row) { this.children.unshift(row); row.parentElement = this; },
  };
  function element() {
    const classes = new Set();
    return {
      parentElement: null, style: {}, attributes: {}, nRemovals: 0, animations: [],
      get isConnected() { return this.parentElement !== null; },
      set className(value) { for (const cls of value.split(/\s+/)) classes.add(cls); },
      classList: { contains: cls => classes.has(cls), add: cls => classes.add(cls) },
      setAttribute(name, value) { this.attributes[name] = value; },
      animate(...args) { this.animations.push(args); },
      remove() {
        if (!this.parentElement) return;
        const siblings = this.parentElement.children;
        siblings.splice(siblings.indexOf(this), 1);
        this.parentElement = null;
        this.nRemovals++;
      },
    };
  }
  const created = [];
  const heroes = [
    { id: 1, heroId: 'fighter', team: 'blue', name: '小元宝', isPlayer: true, type: 'hero' },
    { id: 2, heroId: 'mage', team: 'red', name: '美乐蒂', type: 'hero' },
    { id: 3, heroId: 'tank', team: 'blue', name: '大耳狗', type: 'hero' },
  ];
  const make = runInNewContext(rowBuilder + '\n(e) => {\n' + handling + '\n}', {
    world: { player: heroes[playerTeam === 'red' ? 1 : 0], getEntity: id => heroes.find(h => h.id === id) },
    document: { createElement: () => { const row = element(); created.push(row); return row; } },
    $: selector => { assert.equal(selector, '#killfeed'); return feed; },
    portrait: id => `<img alt="${id}">`,
    iconSVG: key => `<svg data-ico="${key}"></svg>`,
    escape: runInNewContext(section('const escape =', '\n') + '\nescape'),
    feedObjectiveModel, objectiveDisplayText,
    matchMedia: () => ({ matches: false }),
    setTimeout: (fn, delay) => scheduled.push({ fn, at: now + delay }),
  });
  const add = (e = {}) => { make({ type: 'kill', team: 'blue', ...e }); return created.at(-1); };
  function advance(duration) {
    const end = now + duration;
    while (scheduled.length) {
      scheduled.sort((a, b) => a.at - b.at);
      if (scheduled[0].at > end) break;
      const task = scheduled.shift();
      now = task.at;
      task.fn();
    }
    now = end;
  }
  return { feed, add, advance, heroes };
}

test('GAP-547: append bottom in mixed event order and evict only the oldest beyond four', () => {
  const { feed, add } = scene();
  const types = ['kill', 'tower', 'monster', 'kill', 'tower', 'kill'];
  const rows = [];
  for (const [i, type] of types.entries()) {
    rows.push(add({ type, text: 'fixture ' + i }));
    assert.deepEqual(feed.children, rows.slice(-4));
  }
  assert.equal(rows[0].nRemovals, 1);
  assert.equal(rows[1].nRemovals, 1);
  assert.ok(rows.slice(2).every(row => row.isConnected));
});

test('GAP-548: expiry flags at 6500 ms, holds CSS-owned fade 420 ms and then removes', () => {
  const { feed, add, advance } = scene();
  const row = add();
  advance(6499);
  assert.deepEqual(feed.children, [row]);
  assert.equal(row.classList.contains('is-out'), false);
  advance(1);
  assert.equal(row.classList.contains('is-out'), true);
  assert.deepEqual(row.animations, [], 'CSS, not a competing WAAPI animation, owns fading');
  advance(419);
  assert.equal(row.isConnected, true);
  advance(1);
  assert.equal(row.nRemovals, 1);
  assert.deepEqual(feed.children, []);
  assert.match(css, /\.killfeed \.feed-row\.is-out\{animation:kf-out \.4s ease-in forwards\}/);
  assert.match(css, /@keyframes kf-out\{from\{opacity:1;transform:translateX\(0\)\}to\{opacity:0;transform:translateX\(12px\)\}\}/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{\.killfeed \.feed-row\.is-out\{animation:none;opacity:0\}\}/);
});

test('GAP-548: evictions before or during expiry never mark or remove a replacement row', () => {
  const { feed, add, advance } = scene();
  const before = add();
  advance(100);
  const during = add();
  for (let i = 0; i < 3; i++) add();
  assert.equal(before.isConnected, false);
  advance(6400);
  assert.equal(before.classList.contains('is-out'), false);
  advance(100);
  assert.equal(during.classList.contains('is-out'), true);
  const replacement = add();
  assert.equal(during.isConnected, false);
  advance(420);
  assert.equal(during.nRemovals, 1);
  assert.equal(replacement.isConnected, true);
  assert.equal(replacement.classList.contains('is-out'), false);
  assert.equal(feed.children.at(-1), replacement);
});

test('GAP-549: cap the visible list to the last two rows only in the existing portrait guide state', () => {
  const guide = '#hud:has(#guide-arrow:not([hidden]),#tutorial:not([hidden]))';
  const portraitAt = css.lastIndexOf('@media(orientation:portrait){', css.indexOf(guide + ' .fps'));
  assert.ok(portraitAt >= 0);
  const portrait = css.slice(portraitAt, css.indexOf('/* GAP-294', portraitAt));
  assert.ok(portrait.includes(guide + ' .fps'));
  assert.ok(portrait.includes(guide + ' .killfeed>.feed-row:nth-last-child(n+3){display:none}'));
  assert.equal((css.match(/\.feed-row:nth-last-child\(/g) ?? []).length, 1);
});

test('GAP-550: assisted hero row keeps one assist group before killer, a single plus and an accessible full label', () => {
  const { add } = scene();
  const text = '小元宝 <击败> 美乐蒂（大耳狗助攻）';
  const row = add({ killerId: 1, victimId: 2, assists: [3], text });
  assert.equal(row.classList.contains('has-faces'), true);
  assert.equal(row.attributes.role, 'img');
  assert.equal(row.attributes['aria-label'], text);
  assert.ok(row.innerHTML.includes('<span class="feed-name me">我方·小元宝</span> &lt;击败&gt; <span class="feed-name enemy">敌方·美乐蒂</span>（大耳狗助攻）'));
  assert.match(row.innerHTML, /feed-assists"><span class="feed-face ally assist"/);
  assert.match(row.innerHTML, /data-ico="sword".*feed-face enemy victim dead/);
  assert.match(css, /\.killfeed \.feed-assists\{[^}]*\border:-1\}/);
  assert.doesNotMatch(css, /\.has-faces>\.feed-text\{[^}]*(?:clip-path|width:1px)/);
  assert.match(portraits, /#killfeed \.feed-assists::after \{[^}]*content: "\+" \/ "助攻"/);
  const solo = add({ killerId: 1, victimId: 2, text: '单杀' });
  assert.doesNotMatch(solo.innerHTML, /feed-assists|\+/);
  assert.equal(solo.attributes['aria-label'], '单杀');
});

test('mirrored hero names are escaped and coloured per entity from either seat; the label stays plain', () => {
  for (const team of ['blue', 'red']) {
    const { add, heroes } = scene(team);
    const name = `大耳狗<&"'>`;
    heroes[1].name = heroes[2].name = name;
    for (const [killerId, victimId, first, last] of [
      [3, 2, team === 'blue' ? 'ally' : 'enemy', team === 'blue' ? 'enemy' : 'me'],
      [2, 3, team === 'blue' ? 'enemy' : 'me', team === 'blue' ? 'ally' : 'enemy'],
    ]) {
      const row = add({ killerId, victimId, text: `首杀 · ${name} 击败 ${name}` });
      const safe = '大耳狗&lt;&amp;&quot;&#39;&gt;';
      assert.ok(row.innerHTML.includes(`首杀 · <span class="feed-name ${first}">${first === 'enemy' ? '敌方' : '我方'}·${safe}</span> 拍倒了 <span class="feed-name ${last}">${last === 'enemy' ? '敌方' : '我方'}·${safe}</span>`));
      assert.equal(row.attributes['aria-label'], `首杀 · ${name} 拍倒了 ${name}`);
    }
  }
});

test('GAP-550: tower and epic objective text and icons do not become anonymous portraits', () => {
  const { add } = scene();
  const tower = add({ type: 'tower', text: '我方摧毁敌方防御塔', lane: 'mid', tier: 1 });
  const epic = add({ type: 'monster', text: '我方击败河道泡泡龙', variant: 'abyss_drake' });
  for (const row of [tower, epic]) {
    assert.equal(row.classList.contains('has-faces'), false);
    assert.equal(row.attributes['aria-label'], undefined);
    assert.match(row.innerHTML, /feed-text.*feed-ico.*feed-text feed-obj-name/);
  }
  assert.match(tower.innerHTML, /data-ico="tower".*feed-tower is-dead/);
  const neutral = Object.freeze({ type:'tower', team:'neutral', text:'摧毁防御塔' });
  assert.equal(add(neutral).textContent, '摧毁团子塔');
  assert.equal(neutral.text, '摧毁防御塔');
  assert.match(epic.innerHTML, /河道泡泡龙/);
});
