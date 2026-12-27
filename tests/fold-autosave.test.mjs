import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { World, saveChecksum } from '../dist/sim.js';
import { readAutoSave, writeAutoSave, loadAutoSave, clearAutoSave, writeSaveSlot, readSaveSlot } from '../dist/hud.js';

const app = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
function section(start, end) {
  const i = app.indexOf(start), j = app.indexOf(end, i);
  assert.ok(i >= 0 && j > i, start);
  return app.slice(i, j);
}
const helpers = {};
runInNewContext(section('function cappedDpr(', 'let lastBattleBox='), helpers);
const { cappedDpr, isViewportJump } = helpers;

test('DPR budget preserves small screens, caps each large buffer and respects the renderer floor', () => {
  assert.equal(cappedDpr(412, 915, 2), 2);
  assert.equal(cappedDpr(906, 800, 1.25), 1.25);
  for (const [w, h] of [[906, 800], [1920, 1080], [3840, 2160]]) {
    const dpr = cappedDpr(w, h, 2);
    assert.ok(Math.abs(w * h * dpr ** 2 - 2_600_000) < .01);
  }
  assert.equal(cappedDpr(1000, 1000, 2, 1_000_000), 1);
  assert.equal(cappedDpr(8000, 5000, 2), .5);
});

test('viewport jump requires a flip or strictly over 40% area change in either direction', () => {
  const box = (width, height) => ({ width, height });
  const prev = box(100, 200);
  assert.equal(isViewportJump(null, prev), false);
  assert.equal(isViewportJump(prev, box(102, 205)), false);
  assert.equal(isViewportJump(prev, box(140, 200)), false);
  assert.equal(isViewportJump(prev, box(141, 200)), true);
  assert.equal(isViewportJump(prev, box(59, 200)), true);
  assert.equal(isViewportJump(prev, box(200, 100)), true);
  assert.equal(isViewportJump(box(412, 915), box(906, 800)), true);
});

class Store extends Map {
  getItem(k) { return this.get(k) ?? null; }
  setItem(k, v) { this.set(k, v); }
  removeItem(k) { this.delete(k); }
}
const key = 'sf-cute-autosave-v1';
const tutorial = { step: 1, start: { x: 2, y: 3 }, visible: true };
const settings = runInNewContext(section('const DEFAULT_SETTINGS =', '// The solo settings slice') + '\nDEFAULT_SETTINGS');
const now = 1800000000000;
function match() {
  const world = new World({ heroId: 'mage', seed: 7 });
  world.step(1 / 30);
  world.score.blue = 3;
  return world;
}

test('auto save round trips a live match independently of all manual slots', () => {
  const store = new Store(), world = match();
  writeSaveSlot(store, 1, world, settings, tutorial, now);
  assert.equal(readAutoSave(store).status, 'empty');
  const meta = writeAutoSave(store, world, settings, tutorial, now);
  assert.equal(readAutoSave(store).meta.savedAt, now);
  assert.equal(meta.heroId, 'mage');
  const loaded = loadAutoSave(store);
  assert.deepEqual(loaded.world.serialize(), world.serialize());
  assert.deepEqual(loaded.tutorial, tutorial);
  assert.deepEqual(loaded.settings, { ...settings });
  clearAutoSave(store);
  assert.equal(readAutoSave(store).status, 'empty');
  assert.equal(readSaveSlot(store, 1).status, 'valid');
});

test('auto save rejects broken envelope checksums and inconsistent metadata', () => {
  const store = new Store();
  writeAutoSave(store, match(), settings, tutorial);
  const record = JSON.parse(store.get(key));
  record.payload.meta.time++;
  store.set(key, JSON.stringify(record));
  assert.equal(readAutoSave(store).status, 'invalid');
  assert.throws(() => loadAutoSave(store), /损坏/);
  record.checksum = saveChecksum(JSON.stringify(record.payload));
  store.set(key, JSON.stringify(record));
  assert.throws(() => loadAutoSave(store), /不一致/);
});

// Exercise the real startup, lifecycle and validation code with a recording match entry.
async function boot(store, overrides = {}) {
  const events = {};
  const addEventListener = (name, callback) => { events[name] = callback; };
  const ctx = {
    readAutoSave, loadAutoSave, clearAutoSave, writeAutoSave, events,
    window: { localStorage: store, addEventListener }, document: { addEventListener },
    setInterval(fn, ms) { events.tick = fn; events.period = ms; },
    Date: class extends Date { static now() { return now; } }, coopBridge: null, screen: 'home', world: null,
    DEFAULT_SETTINGS: settings, settings, CAMERA_DISTANCE_VERSION: 2, readCameraDistance: v => v.cameraDistance,
    tutorialSteps: [1, 2], tutorialStep: tutorial.step, tutorialStart: tutorial.start, $: () => ({ hidden: false }),
    startMatch({ resume }) { ctx.world = resume.world; ctx.screen = 'battle'; },
    changeScreen(next) { ctx.screen = next; }, notify(text) { ctx.message = text; }, ...overrides,
  };
  await runInNewContext(section('function validateSavedSettings(', 'function openSaveSlots(') +
    section('function saveCurrentMatch(', "$('#enter-match').addEventListener") +
    section('function discardAutoSave(', 'function openHelp(') +
    app.slice(app.indexOf('async function restoreAutoSave(')), ctx);
  return ctx;
}

test('periodic, hidden and pagehide saves restore time, score and hero; winner stops writes', async () => {
  const store = new Store(), ctx = await boot(store);
  assert.equal(ctx.events.period, 5000);
  ctx.events.tick();
  assert.equal(store.size, 0);
  ctx.screen = 'battle';
  ctx.world = match();
  ctx.document.hidden = true;
  for (const event of ['tick', 'visibilitychange', 'pagehide']) {
    ctx.world.step(1 / 30);
    ctx.events[event]();
    assert.equal(readAutoSave(store).meta.time, ctx.world.time);
  }
  writeAutoSave(store, ctx.world, settings, tutorial, now - 30 * 60_000);
  const resumed = await boot(store);
  assert.equal(resumed.screen, 'battle');
  assert.equal(resumed.world.time, ctx.world.time);
  assert.deepEqual(resumed.world.score, ctx.world.score);
  assert.equal(resumed.world.player.heroId, 'mage');
  assert.match(resumed.message, /恢复/);
  resumed.world.winner = 'blue';
  const buttons = {};
  Object.assign(resumed, {
    resultShown: false, settings: { tutorial: false }, audio: { play() {} }, clearMusicReturnTimer() {},
    setTimeout() {}, storage: { read: () => [], write() {} }, fmt: String, difficultyNames: {}, difficulty: 'normal',
    showModal() {}, boardHTML() {}, closeModal() {}, heroSelect() { resumed.screen = 'selection'; },
    $: id => ({ addEventListener(event, handler) { buttons[id] = handler; } }),
  });
  runInNewContext(section('function showResult(){', 'function scheduleResult('), resumed);
  resumed.showResult();
  resumed.events.pagehide();
  assert.equal(store.size, 0);
  assert.equal((await boot(store)).screen, 'home');
  for (const [id, screen] of [['#result-home', 'home'], ['#result-replay', 'selection']]) {
    writeAutoSave(store, match(), settings, tutorial, now);
    buttons[id]();
    assert.equal(resumed.screen, screen);
    assert.equal(store.size, 0);
  }
});

test('expired, corrupt, invalid settings and failed match startup clear the record and leave home visible', async () => {
  const store = new Store(), world = match();
  for (const reason of ['expired', 'corrupt', 'settings', 'startup']) {
    writeAutoSave(store, world, reason === 'settings' ? {} : settings, tutorial, now - (reason === 'expired' ? 1800001 : 0));
    if (reason === 'corrupt') store.set(key, '{');
    const ctx = await boot(store, reason === 'startup' ? { async startMatch() { throw Error('failed'); } } : {});
    assert.equal(ctx.screen, 'home', reason);
    assert.equal(store.size, 0, reason);
  }
});

test('coop ignores solo saves and storage failures stay silent', async () => {
  const store = new Store();
  writeAutoSave(store, match(), settings, tutorial, now);
  const coop = await boot(store, { coopBridge: {} });
  assert.deepEqual(coop.events, {});
  coop.discardAutoSave();
  assert.equal(coop.screen, 'home');
  assert.ok(store.has(key));
  const ctx = await boot(store);
  store.setItem = () => { throw Error('quota'); };
  assert.doesNotThrow(ctx.events.tick);
  assert.equal(readAutoSave(store).meta.savedAt, now);
});

test('only the confirmed quit clears the solo record, including across pagehide', async () => {
  const store = new Store();
  writeAutoSave(store, match(), settings, tutorial, now);
  const ctx = await boot(store);
  const btn = { dataset: {}, classList: { add() {} }, style: {} };
  Object.assign(ctx, {
    $: () => btn, modalType: 'settings', performance: { now: () => 10 },
    clearTimeout() {}, setTimeout() {}, closeModal() {},
  });
  runInNewContext(section('function showQuit(', 'function discardAutoSave('), ctx);
  ctx.showQuit();
  assert.ok(store.has(key));
  ctx.showQuit();
  ctx.events.pagehide();
  assert.equal(ctx.screen, 'home');
  assert.equal(store.size, 0);
  assert.equal((await boot(store)).screen, 'home');
});
