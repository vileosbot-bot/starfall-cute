import test from 'node:test';
import assert from 'node:assert/strict';
import { Renderer } from '../dist/render.js';
import { HEROES } from '../dist/sim.js';
import { PORTRAIT_CAST } from '../dist/portraits.js';

test('simulation and portrait roster agree on all five pet names', () => {
  assert.deepEqual(HEROES.map(h => [h.id, h.name]), [
    ['tank', '大耳狗'], ['fighter', '小元宝'], ['mage', '美乐蒂'],
    ['marksman', '小黄鸭'], ['assassin', '库洛米'],
  ]);
  for (const hero of HEROES) assert.equal(PORTRAIT_CAST[hero.id].name, hero.name);
});

test('2D fallback paints each pet with its own coat, accent and signature prop', () => {
  const palettes = {
    tank: ['#faffff', '#80ddff', '#ffe5a5', '#b66539'],
    fighter: ['#ffdbb9', '#ff8678', '#fff9e7', '#65dfdc'],
    mage: ['#fff9ec', '#ff8fb5', '#e2c08a', '#fff078'],
    marksman: ['#ffe458', '#ff942f', '#59dfff', '#31addb'],
    assassin: ['#d1beff', '#403659', '#a4edff', '#ff86b5'],
  };
  for (const [heroId, colors] of Object.entries(palettes)) {
    const painted = new Set();
    const ctx = new Proxy({
      fill() { painted.add(this.fillStyle); },
      stroke() { painted.add(this.strokeStyle); },
    }, { get: (target, key) => target[key] ?? (() => {}) });
    Renderer.prototype._hero.call({ time: 0 }, ctx, { heroId }, false);
    for (const color of colors) assert.ok(painted.has(color), `${heroId} uses ${color}`);
  }
});
