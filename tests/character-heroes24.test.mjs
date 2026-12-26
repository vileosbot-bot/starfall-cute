import { checkColors } from './pet-appearance.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { M, Q, VERTEX_STRIDE, MAT } from '../dist/glkit.js';
import { HERO_BUILDERS, FIGHTER_AXE_SPEC } from '../dist/models3d.js';
import {
  HERO_GAIT, HERO_STAGE_PRESETS, HERO_PORTRAIT_CAMERA, evaluateHeroPose,
} from '../dist/render3d.js';
import { PORTRAIT_CAST, portraitSVG, portraitURL } from '../dist/portraits.js';
import { serveDist, launch, openGame, startFrozen } from './browser-harness.mjs';

const DEG = Math.PI / 180;
const HERO_IDS = ['tank', 'fighter', 'mage', 'marksman', 'assassin'];

function computePoseFK(model, pose) {
  const P = model.pivots, parents = model.parents, W = {};
  const ho = pose.hipsOffset || [0, 0, 0];
  for (const j of model.joints) {
    const r = pose.joints[j] || [0, 0, 0];
    let loc = M.pivot(P[j], Q.toMat4(Q.fromEuler(r[0], r[1], r[2])));
    if (j === 'hips' && (ho[0] || ho[1] || ho[2])) {
      loc = M.mul(M.translate(ho[0], ho[1], ho[2]), loc);
    }
    W[j] = parents[j] ? M.mul(W[parents[j]], loc) : loc;
  }
  return W;
}

test('小元宝 (fighter): proportions, coral headband and twin bottle hammers', () => {
  const cyj = HERO_BUILDERS.fighter('blue');
  const tank = HERO_BUILDERS.tank('blue');
  const mage = HERO_BUILDERS.mage('blue');
  const lg = HERO_BUILDERS.marksman('blue');
  const jk = HERO_BUILDERS.assassin('blue');

  // World height ~3.44, strictly 2nd tallest: tank > fighter > mage ≈ marksman > assassin
  assert.ok(cyj.worldHeight >= 3.38 && cyj.worldHeight <= 3.50, `小元宝 worldHeight ~3.44 (${cyj.worldHeight.toFixed(3)})`);
  assert.ok(tank.worldHeight > cyj.worldHeight && cyj.worldHeight > mage.worldHeight,
    `Height gradient tank(${tank.worldHeight.toFixed(2)}) > fighter(${cyj.worldHeight.toFixed(2)}) > mage(${mage.worldHeight.toFixed(2)})`);
  assert.ok(cyj.worldHeight > lg.worldHeight && cyj.worldHeight > jk.worldHeight);
  assert.ok(Math.abs(cyj.spec.shoulderX - 0.34) < 0.008, `小元宝 half-shoulder ~0.34 (${cyj.spec.shoulderX})`);
  assert.ok(Math.abs(cyj.spec.hipX - 0.15) < 0.008, `小元宝 hipX ~0.15 (${cyj.spec.hipX})`);
  const headRatio = cyj.height / cyj.headHeight;
  const legRatio = cyj.legHeight / cyj.height;
  assert.ok(headRatio >= 3.8 && headRatio <= 4.1, `head-body ratio ${headRatio.toFixed(2)} in [3.8, 4.1]`);
  assert.ok(legRatio >= 0.33 && legRatio <= 0.40, `leg ratio ${(legRatio * 100).toFixed(1)}% in [33%, 40%]`);

  // Grounded minY=0.0000 and all 6 materials present
  let minY = Infinity;
  const mats = new Set();
  for (const [k, geo] of Object.entries(cyj.groups)) {
    for (let i = 0; i < geo.n; i += VERTEX_STRIDE) {
      mats.add(Math.round(geo.buf[i + 10]));
      if (k !== 'weaponL' && k !== 'weaponR') minY = Math.min(minY, geo.buf[i + 1]);
    }
  }
  assert.ok(Math.abs(minY) < 0.005, `小元宝 grounded at minY=${minY.toFixed(4)}`);
  for (const m of [MAT.cloth, MAT.skin, MAT.leather, MAT.metal, MAT.crystal, MAT.fur]) {
    assert.ok(mats.has(m), `小元宝 uses material ${m}`);
  }

  checkColors(cyj, 'head', 'ffcea4', 'ff5143', '542e39');
  for (const hand of ['weaponL', 'weaponR']) {
    checkColors(cyj, hand, 'ff5143', 'fff5cd', '16bdb8', 'ffbc40');
  }
  assert.equal(cyj.groups.weaponL.n, cyj.groups.weaponR.n);
});

// ---- 2. 小元宝 bespoke poses: shoulder-carry run, axe-propped idle, two-handed combo (left-hand IK on shaft), s1/s2, ult horizontal axe 2.4 rev/s spin ----
test('r24 小元宝 poses: shoulder-carry run, TU stance-carry idle, two-handed atkA/atkB combo with left-hand IK, s1/s2 & ult horizontal axe spin', () => {
  const cyj = HERO_BUILDERS.fighter('blue');
  const s = cyj.spec, A = FIGHTER_AXE_SPEC;
  const gripErr = (pose, gY = A.gripLY) => {
    const W = computePoseFK(cyj, pose);
    const handL = M.project(W.foreL, -s.shoulderX, s.handY, 0.04);
    const gripL = M.project(W.weaponR, s.shoulderX, s.handY + gY, 0.04);
    return { err: Math.hypot(handL[0] - gripL[0], handL[1] - gripL[1], handL[2] - gripL[2]), W };
  };

  // Run: carry axe over right shoulder (axe head high & behind shoulder, left arm swinging freely)
  const runA = evaluateHeroPose(cyj, { move: 1, stride: 0.25, atk: -1, t: 1.0 });
  const runB = evaluateHeroPose(cyj, { move: 1, stride: 0.75, atk: -1, t: 1.0 });
  assert.equal(runA.action, 'run');
  const wRun = computePoseFK(cyj, runA);
  const runHead = M.project(wRun.weaponR, s.shoulderX, s.handY + A.headY, 0.04);
  assert.ok(runHead[1] > 1.45 && runHead[0] > 0.35 && runHead[2] < 0.05,
    `Run carries axe head over right shoulder (${runHead.slice(0, 3).map(v => v.toFixed(2))})`);
  assert.ok(Math.abs(runA.joints.armL[0] - runB.joints.armL[0]) > 40 * DEG, 'Left arm swings freely while right shoulder carries axe');
  assert.ok(HERO_GAIT.fighter.stride === 2.75 && HERO_GAIT.fighter.bob <= 0.06, 'Steady heavy stride parameters aligned with dw');

  // Idle: TU stance carry (orig TU @1155517), blade clear of the face, both hands on shaft
  const idle = evaluateHeroPose(cyj, { move: 0, atk: -1, t: 1.0 });
  assert.equal(idle.action, 'idle');
  const { err: idleErr, W: wIdle } = gripErr(idle);
  const idleButt = M.project(wIdle.weaponR, s.shoulderX, s.handY + A.buttY, 0.04);
  const idleHead = M.project(wIdle.weaponR, s.shoulderX, s.handY + A.headY, 0.04);
  assert.ok(idleButt[1] >= 0.9 && idleButt[1] <= 1.15 &&
    idleHead[1] >= 1.45 && idleHead[1] <= 1.75 && idleHead[0] > 1.0,
    `Original TU stance-carry keeps axe head clear of face (buttY=${idleButt[1].toFixed(2)}, headX=${idleHead[0].toFixed(2)}, headY=${idleHead[1].toFixed(2)})`);
  assert.ok(idleErr < 0.08, `Both hands rest on axe shaft in idle (left hand IK err=${idleErr.toFixed(3)}m)`);

  // Two-handed attack combo: atkA (vertical chop) & atkB (horizontal cleave) differ clearly, left hand IK locks on shaft
  const atkAWind = evaluateHeroPose(cyj, { move: 0, atk: 0.25, atkVariant: 0, t: 1.0 });
  const atkACut = evaluateHeroPose(cyj, { move: 0, atk: 0.56, atkVariant: 0, t: 1.0 });
  const atkBCut = evaluateHeroPose(cyj, { move: 0, atk: 0.58, atkVariant: 1, t: 1.0 });
  const { err: errAW, W: wAW } = gripErr(atkAWind);
  const { err: errAC, W: wAC } = gripErr(atkACut);
  const { err: errBC, W: wBC } = gripErr(atkBCut);
  const headAW = M.project(wAW.weaponR, s.shoulderX, s.handY + A.headY, 0.04);
  const headAC = M.project(wAC.weaponR, s.shoulderX, s.handY + A.headY, 0.04);
  const headBC = M.project(wBC.weaponR, s.shoulderX, s.handY + A.headY, 0.04);
  assert.ok(headAW[1] - headAC[1] > 1.5, `atkA executes massive vertical overhead chop (${headAW[1].toFixed(2)} -> ${headAC[1].toFixed(2)})`);
  assert.ok(Math.abs(headBC[1] - headAC[1]) > 0.45, `atkB horizontal cleave distinct from atkA vertical chop (${headBC[1].toFixed(2)} vs ${headAC[1].toFixed(2)})`);
  assert.ok(errAW < 0.08 && errAC < 0.08 && errBC < 0.08, `Two-handed combo left-hand IK stays locked on shaft (${errAW.toFixed(3)}/${errAC.toFixed(3)}/${errBC.toFixed(3)}m)`);

  // s1 wide slash & s2 forward dash lunge
  const s1Wind = evaluateHeroPose(cyj, { move: 0, skill: 's1', skillProg: 0.20, t: 1.0 });
  const s1Cut = evaluateHeroPose(cyj, { move: 0, skill: 's1', skillProg: 0.55, t: 1.0 });
  assert.equal(s1Cut.action, 's1');
  assert.ok(Math.abs(s1Cut.joints.torso[1] - s1Wind.joints.torso[1]) > 40 * DEG, 's1 executes wide torso-twisting horizontal slash');
  const s2 = evaluateHeroPose(cyj, { move: 0, skill: 's2', skillProg: 0.45, t: 1.0 });
  assert.equal(s2.action, 's2');
  assert.ok(s2.joints.hips[0] > 20 * DEG && gripErr(s2).err < 0.08, 's2 lunges forward gripping axe with both hands');

  // ult: two-handed horizontal axe high-speed self-spin (~2.4 rev/s)
  const ultEarly = evaluateHeroPose(cyj, { move: 0, skill: 'ult', spinAge: 0.5, t: 1.0 });
  const ultLate = evaluateHeroPose(cyj, { move: 0, skill: 'ult', spinAge: 1.5, t: 1.0 });
  assert.equal(ultLate.action, 'ult');
  const spinRateRevPerSec = Math.abs(ultLate.rootSpinY - ultEarly.rootSpinY) / (Math.PI * 2);
  assert.ok(Math.abs(spinRateRevPerSec - 2.4) < 0.05, `ult spins at 2.4 rev/s (${spinRateRevPerSec.toFixed(2)} rev/s)`);
  const { err: ultErr, W: wUlt } = gripErr(ultLate);
  const ultButt = M.project(wUlt.weaponR, s.shoulderX, s.handY + A.buttY, 0.04);
  const ultHead = M.project(wUlt.weaponR, s.shoulderX, s.handY + A.headY, 0.04);
  assert.ok(Math.abs(ultHead[1] - ultButt[1]) < 0.20, `ult holds axe horizontally flat (buttY=${ultButt[1].toFixed(2)}, headY=${ultHead[1].toFixed(2)})`);
  assert.ok(Math.hypot(ultHead[0], ultHead[2]) > 1.0, `ult sweeps axe wide outward (r=${Math.hypot(ultHead[0], ultHead[2]).toFixed(2)}m)`);
  assert.ok(ultErr < 0.08, `ult grips axe with both hands (left-hand IK err=${ultErr.toFixed(3)}m)`);
});

test('five pet names, SVG accessories, stage presets and cameras', () => {
  const pets = {
    tank: ['大耳狗', /data-part="cinnamon-shield"/g, 1],
    fighter: ['小元宝', /data-part="bottle-hammer"/g, 2],
    mage: ['美乐蒂', /href="#[^"]+-flower"/g, 5],
    marksman: ['小黄鸭', /data-part="water-gun"/g, 1],
    assassin: ['库洛米', /data-part="skull-pin"/g, 1],
  };
  for (const id of HERO_IDS) {
    const [name, part, count] = pets[id];
    assert.equal(PORTRAIT_CAST[id].name, name);
    const svg = portraitSVG(id, { full: true });
    assert.equal(svg.match(part)?.length, count, name);
    assert.ok(svg.includes(PORTRAIT_CAST[id].skin), name);
    assert.ok(portraitURL(id).startsWith('data:image/svg+xml'), `${id} fallback portraitURL valid`);
    assert.ok(HERO_STAGE_PRESETS[id]?.actions?.length >= 3, `${id} HeroStage preset defines >=3 rotating showcase actions`);
    assert.ok(HERO_PORTRAIT_CAMERA[id]?.dist > 2.0, `${id} offscreen 3D portrait camera configured`);
  }
});

// ---- 4. WebGL2 offscreen 3D portraits + HeroStage 5-hero showcase poses & action cycling + UI portrait source identity ----
test('r24 WebGL2 offscreen 3D portraits, HeroStage 5-hero showcase & select/HUD portrait convergence', async t => {
  const { browser, skip } = await launch();
  if (skip) { t.skip(skip); return; }
  const server = await serveDist();
  try {
    const { context, page, errors } = await openGame(browser, server.url, { width: 960, height: 540 });
    await page.evaluate(() => window.__starfall.select());
    // Stage readiness and the five independent 3D readbacks can now arrive
    // separately; wait for the real PNGs, not just for their stage sibling.
    await page.waitForFunction(() => {
      const imgs=[...document.querySelectorAll('#roster .hero-card img')];
      return !!window.__starfall.stage && imgs.length===5 &&
        imgs.every(img=>img.complete && img.naturalWidth===192 && img.src.startsWith('data:image/png;base64,'));
    }, null, { timeout: 30000 });

    const selectCheck = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('#roster .hero-card')].map(card => ({
        id: card.dataset.hero,
        src: card.querySelector('img')?.getAttribute('src') || '',
        w: card.querySelector('img')?.naturalWidth || 0,
      }));
      const stage = window.__starfall.stage;
      const stageResults = {};
      for (const id of ['tank', 'fighter', 'mage', 'marksman', 'assassin']) {
        stage.setHero(id);
        stage.clock = 1.0;
        const stIdle = stage.getShowcaseState(1.0);
        stage.draw(1 / 60);
        const stAct0 = stage.getShowcaseState(4.0);
        stage.draw(1 / 60);
        const stAct1 = stage.getShowcaseState(9.0);
        stageResults[id] = {
          idleAction: stIdle.inAction,
          act0: stAct0.actSpec.kind + ':' + (stAct0.actSpec.skill ?? stAct0.actSpec.variant),
          act1: stAct1.actSpec.kind + ':' + (stAct1.actSpec.skill ?? stAct1.actSpec.variant),
          baseYaw: stIdle.preset.baseYaw,
        };
      }
      return { imgs, stageResults };
    });

    assert.equal(selectCheck.imgs.length, 5, '5 hero cards rendered in roster');
    const uniqueSrcs = new Set(selectCheck.imgs.map(i => i.src));
    assert.equal(uniqueSrcs.size, 5, 'All 5 hero portraits are distinct rendered images');
    for (const img of selectCheck.imgs) {
      assert.ok(img.src.startsWith('data:image/png;base64,'), `${img.id} select portrait rendered from WebGL2 3D pipeline (not static mismatch)`);
      assert.ok(img.src.length > 4000, `${img.id} offscreen 3D portrait PNG is non-blank HD image (${img.src.length} chars)`);
    }
    for (const id of HERO_IDS) {
      const r = selectCheck.stageResults[id];
      assert.equal(r.idleAction, false, `${id} HeroStage starts in bespoke standing showcase stance at clock=1`);
      assert.notEqual(r.act0, r.act1, `${id} HeroStage cycles between distinct showcase actions (${r.act0} -> ${r.act1})`);
    }

    // Enter battle as 小元宝 and verify HUD portrait src === select screen portrait src (100% same-source!)
    const selectFighterSrc = selectCheck.imgs.find(i => i.id === 'fighter').src;
    await startFrozen(page, { heroId: 'fighter', seed: 1122, seconds: 2, clock: 1.5 });
    const hudCheck = await page.evaluate(() => ({
      playerSrc: document.querySelector('#player-portrait img')?.getAttribute('src') || '',
      mates: [...document.querySelectorAll('#team-strip img')].map(el => el.getAttribute('src') || ''),
    }));
    assert.equal(hudCheck.playerSrc, selectFighterSrc, 'Battle HUD player portrait is byte-identical to hero-select 3D portrait');
    assert.ok(hudCheck.mates.length === 4 && hudCheck.mates.every(s => s.startsWith('data:image/png;base64,')), 'All 4 teammate HUD portraits use WebGL2 3D portraits');
    assert.deepEqual(errors, [], 'Zero console/page/WebGL2 errors across HeroStage & offscreen portrait pipeline');
    await context.close();
  } finally {
    await browser.close();
    await server.close();
  }
});

// ---- 5. WebGL2 小元宝 combat runtime: shoulder-carry run, combo, s1/s2/ult spin & 10-hero mirror match readability smoke ----
test('r24 WebGL2 小元宝 combat poses (s1/s2/ult spin) & 10-hero mirror team readability smoke', async t => {
  const { browser, skip } = await launch();
  if (skip) { t.skip(skip); return; }
  const server = await serveDist();
  try {
    const { context, page, errors } = await openGame(browser, server.url, { width: 960, height: 540 });
    await startFrozen(page, { heroId: 'fighter', seed: 1122, seconds: 2, clock: 1.5 });

    const combat = await page.evaluate(() => {
      const s = window.__starfall, w = s.world, r = s.renderer, p = w.player;
      p.level = 6; p.skillLevels = [1, 1, 1]; p.mp = p.maxMp; p.cooldowns = [0, 0, 0]; p._castingUntil = 0;
      // Trigger s1, s2, and ult spin and advance cleanly
      const c1 = w.command({ type: 'cast', slot: 0, x: p.x + 3, y: p.y });
      s.advance(0.18, 2.0);
      const stAfterS1 = r.state.get(p.id)?.skill || null;

      p.cooldowns[1] = 0; p.mp = p.maxMp; p._castingUntil = 0;
      const c2 = w.command({ type: 'cast', slot: 1, x: p.x + 4, y: p.y });
      s.advance(0.14, 2.2);

      p.cooldowns[2] = 0; p.mp = p.maxMp; p._castingUntil = 0;
      const c3 = w.command({ type: 'cast', slot: 2, x: p.x, y: p.y });
      s.advance(0.25, 2.5);
      const spinActive = !!r.vfx.spinAuras.get(p.id) || (p._spinUntil || 0) > r.time;

      // Gather all 10 heroes (blue 5 + red 5 mirror) into view and render 2 frames
      const heroes = w.entities.filter(e => e.type === 'hero' && e.alive);
      heroes.forEach((h, i) => {
        const ang = (i / heroes.length) * Math.PI * 2;
        h.x = p.x + Math.cos(ang) * 4.5;
        h.y = p.y + Math.sin(ang) * 4.5;
      });
      s.advance(1 / 30, 2.6);
      return {
        c1: c1.ok, c2: c2.ok, c3: c3.ok,
        stAfterS1, spinActive,
        heroCount: heroes.length,
        blueCount: heroes.filter(h => h.team === 'blue').length,
        redCount: heroes.filter(h => h.team === 'red').length,
        drawCalls: r.stats.drawCalls,
      };
    });

    assert.equal(combat.c1, true, '小元宝 s1 cast succeeded');
    assert.equal(combat.c2, true, '小元宝 s2 cast succeeded');
    assert.equal(combat.c3, true, '小元宝 ult cast succeeded');
    assert.equal(combat.spinActive, true, '小元宝 ult spin aura & spin pose active');
    assert.equal(combat.heroCount, 10, 'All 10 heroes (blue 5 + red 5) rendered together');
    assert.equal(combat.blueCount, 5);
    assert.equal(combat.redCount, 5);
    assert.ok(combat.drawCalls > 150, `10-hero teamfight rendered full articulated meshes + outlines (${combat.drawCalls} drawCalls)`);
    assert.deepEqual(errors, [], 'Zero WebGL2/page errors during 小元宝 skill combat & 10-hero teamfight');
    await context.close();
  } finally {
    await browser.close();
    await server.close();
  }
});
