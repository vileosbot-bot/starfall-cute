import { checkColors } from './pet-appearance.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { M, Q, VERTEX_STRIDE } from '../dist/glkit.js';
import {
  HERO_BUILDERS, MAGE_CRADLE_POSE,
} from '../dist/models3d.js';
import { HERO_GAIT, evaluateHeroPose } from '../dist/render3d.js';

const DEG = Math.PI / 180;

// Helper: compute world-space joint FK matrices for a posed 16-joint hero model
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

// Helper: bounding box of a Geo transformed by optional 4x4 matrix
function geoBounds(geo, mat = null) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < geo.n; i += VERTEX_STRIDE) {
    let x = geo.buf[i], y = geo.buf[i + 1], z = geo.buf[i + 2];
    if (mat) {
      const p = M.project(mat, x, y, z);
      x = p[0]; y = p[1]; z = p[2];
    }
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }
  return { minX, maxX, minY, maxY, minZ, maxZ, dx: maxX - minX, dy: maxY - minY, dz: maxZ - minZ };
}

test('大耳狗 (tank): proportions, caramel ears and cinnamon shield', () => {
  const tank = HERO_BUILDERS.tank('blue');
  const others = ['fighter', 'mage', 'marksman', 'assassin'].map(id => HERO_BUILDERS[id]('blue'));

  // World height tallest across all 5 heroes & >= 3.6 (~3.80)
  assert.ok(tank.worldHeight >= 3.6, `大耳狗 worldHeight ${tank.worldHeight.toFixed(3)} >= 3.6`);
  for (const o of others) {
    assert.ok(tank.worldHeight > o.worldHeight, `大耳狗 (${tank.worldHeight.toFixed(2)}) > ${o.id} (${o.worldHeight.toFixed(2)})`);
  }

  // DU proportions: half-shoulder 0.47, hipX 0.19, head:body in [3.8, 4.3], leg ~33-38%
  assert.ok(Math.abs(tank.spec.shoulderX - 0.47) < 0.015, `大耳狗 half-shoulder ~0.47 (${tank.spec.shoulderX})`);
  assert.ok(Math.abs(tank.spec.hipX - 0.19) < 0.015, `大耳狗 hipX ~0.19 (${tank.spec.hipX})`);
  const headRatio = tank.height / tank.headHeight;
  const legRatio = tank.legHeight / tank.height;
  assert.ok(headRatio >= 3.8 && headRatio <= 4.3, `大耳狗 head-body ratio ${headRatio.toFixed(2)} in [3.8, 4.3]`);
  assert.ok(legRatio >= 0.32 && legRatio <= 0.39, `大耳狗 leg ratio ${(legRatio * 100).toFixed(1)}%`);

  checkColors(tank, 'head', 'fffbef', 'ac5523', '422936');
  checkColors(tank, 'weaponL', 'a54421', 'ffca78', 'ffc247', '00aca1');
  checkColors(tank, 'weaponR', 'ffc247', '00aca1');
});

test('美乐蒂 (mage): proportions, pink hood and daisy wand', () => {
  const mage = HERO_BUILDERS.mage('blue');

  // OU slender proportions: half-shoulder 0.265, hipX 0.105, worldHeight ~3.27, head:body in [3.8, 4.3]
  assert.ok(Math.abs(mage.spec.shoulderX - 0.265) < 0.008, `美乐蒂 half-shoulder ~0.265 (${mage.spec.shoulderX})`);
  assert.ok(Math.abs(mage.spec.hipX - 0.105) < 0.008, `美乐蒂 hipX ~0.105 (${mage.spec.hipX})`);
  assert.ok(mage.worldHeight >= 3.18 && mage.worldHeight <= 3.36, `美乐蒂 worldHeight ~3.27 (${mage.worldHeight.toFixed(3)})`);
  const headRatio = mage.height / mage.headHeight;
  assert.ok(headRatio >= 3.8 && headRatio <= 4.3, `美乐蒂 head-body ratio ${headRatio.toFixed(2)} in [3.8, 4.3]`);

  checkColors(mage, 'head', 'fffdf6', 'ff659b', 'ffa0bc');
  checkColors(mage, 'weaponL', 'fff1ee', 'ff659b', 'ffda44', '19c998');
  assert.equal(mage.groups.weaponR.n, 0);
});

// ---- 3. 大耳狗 bespoke poses: heavy gait, 3-variant attack, s1 charge, s2/guard, ult 3.4m leap ----
test('r22 大耳狗 bespoke poses: heavy gait, 3-variant attack/slam, s1 30deg charge, guard, ult 3.4m leap', () => {
  const tank = HERO_BUILDERS.tank('blue');
  assert.equal(HERO_GAIT.tank.stride, 2.9);
  assert.equal(HERO_GAIT.tank.stance, 0.44);
  assert.ok(Math.abs(HERO_GAIT.tank.bob - 0.07) < 1e-4);
  assert.ok(Math.abs(HERO_GAIT.tank.sway - 0.06) < 1e-4);

  // Move: left shield arm sways ±5°, right sword arm ∓12°
  const m0 = evaluateHeroPose(tank, { move: 1, stride: 0.0, atk: -1, t: 0 });
  const mHalf = evaluateHeroPose(tank, { move: 1, stride: 0.5, atk: -1, t: 0 });
  assert.equal(m0.action, 'run');
  const shSwingDeg = Math.abs(m0.joints.armL[0] - mHalf.joints.armL[0]) / DEG;
  const swSwingDeg = Math.abs(m0.joints.armR[0] - mHalf.joints.armR[0]) / DEG;
  assert.ok(shSwingDeg >= 8 && shSwingDeg <= 12, `shield arm total swing ${shSwingDeg.toFixed(1)}° (~10° = ±5°)`);
  assert.ok(swSwingDeg >= 20 && swSwingDeg <= 28, `sword arm total swing ${swSwingDeg.toFixed(1)}° (~24° = ∓12°)`);

  // atkA overhead cleave: armR winds up near -150° then cleaves through to ~-28°
  const atkAWind = evaluateHeroPose(tank, { move: 0, atk: 0.23, atkKind: 'atkA', t: 0 });
  const atkAFollow = evaluateHeroPose(tank, { move: 0, atk: 0.62, atkKind: 'atkA', t: 0 });
  assert.equal(atkAWind.action, 'attack');
  assert.ok(atkAWind.joints.armR[0] / DEG <= -135, `atkA windup armR ${(atkAWind.joints.armR[0] / DEG).toFixed(1)}° near -150°`);
  assert.ok(atkAFollow.joints.armR[0] / DEG >= -45 && atkAFollow.joints.armR[0] / DEG <= -15, `atkA cleave armR ${(atkAFollow.joints.armR[0] / DEG).toFixed(1)}° near -28°`);

  // atkB side backhand slash differs clearly from atkA
  const atkB = evaluateHeroPose(tank, { move: 0, atk: 0.52, atkKind: 'atkB', t: 0 });
  assert.ok(atkB.joints.armR[2] / DEG > 50, `atkB sweeps armR outward (${(atkB.joints.armR[2] / DEG).toFixed(1)}°)`);

  // slam two-arm smash: armL ~-150°, armR ~-120° at windup, hips drop -0.24 at smash
  const slamWind = evaluateHeroPose(tank, { move: 0, atk: 0.25, atkKind: 'slam', t: 0 });
  const slamHit = evaluateHeroPose(tank, { move: 0, atk: 0.55, atkKind: 'slam', t: 0 });
  assert.ok(slamWind.joints.armL[0] / DEG <= -135 && slamWind.joints.armR[0] / DEG <= -110, 'slam windup raises both arms (-150°/-120°)');
  assert.ok(slamHit.hipsOffset[1] <= -0.22, `slam impact drops hips to ${slamHit.hipsOffset[1].toFixed(3)} (~-0.24)`);

  // s1 shield charge: forward lean 30°, drop ~0.16, shield forward
  const s1 = evaluateHeroPose(tank, { move: 0, atk: -1, skill: 's1', skillProg: 0.5, t: 0.2 });
  assert.equal(s1.action, 's1');
  const totalLeanDeg = (s1.joints.hips[0] + s1.joints.torso[0]) / DEG;
  assert.ok(totalLeanDeg >= 27 && totalLeanDeg <= 33, `s1 charge total lean ${totalLeanDeg.toFixed(1)}° (~30°)`);
  assert.ok(s1.hipsOffset[1] <= -0.12 && s1.hipsOffset[1] >= -0.20, `s1 charge hip drop ${s1.hipsOffset[1].toFixed(3)} (~-0.16)`);

  // s2 & guard stance raise shield in front
  const guardPose = evaluateHeroPose(tank, { move: 0, atk: -1, guard: true, t: 0 });
  const idlePose = evaluateHeroPose(tank, { move: 0, atk: -1, guard: false, t: 0 });
  assert.equal(guardPose.action, 'guard');
  assert.ok(guardPose.joints.armL[0] < idlePose.joints.armL[0] - 15 * DEG, 'guard raises shield arm higher than idle');
  assert.ok(guardPose.joints.foreL[1] > idlePose.joints.foreL[1] + 20 * DEG, 'guard swings shield across chest');

  // ult leap shield-slam peaks at 3.4m liftY
  const ultPeak = evaluateHeroPose(tank, { move: 0, atk: -1, skill: 'ult', skillProg: 0.5, t: 0.5 });
  assert.equal(ultPeak.action, 'ult');
  assert.ok(Math.abs(ultPeak.liftY - 3.4) < 0.02, `ult leap peak liftY ${ultPeak.liftY.toFixed(3)} (~3.4m)`);
  assert.ok(ultPeak.joints.armL[0] / DEG <= -110 && ultPeak.joints.armR[0] / DEG <= -135, 'ult mid-air raises shield & sword high');
});

// ---- 4. 美乐蒂 bespoke poses: dignified gait, 2.78s pluck, flower wand anti-clipping, s1 +42°, ult 7Hz tremolo ----
test('r22 美乐蒂 bespoke poses: dignified gait, 2.78s idle pluck, anti-clipping flower wand cradle, s1 +42°, ult 7Hz tremolo & 3.6x glow', () => {
  const mage = HERO_BUILDERS.mage('blue');
  assert.equal(HERO_GAIT.mage.stride, 2.1);
  assert.equal(HERO_GAIT.mage.lift, 0.14);
  assert.ok(Math.abs(HERO_GAIT.mage.bob - 0.028) < 1e-4);
  assert.ok(Math.abs(HERO_GAIT.mage.twist - 4 * DEG) < 1e-4);
  assert.ok(Math.abs(HERO_GAIT.mage.lean - 11 * DEG) < 1e-4);

  // Walk: flower wand rocks gently ±1.5°
  const wA = evaluateHeroPose(mage, { move: 1, stride: 0.125, atk: -1, t: 0 });
  const wB = evaluateHeroPose(mage, { move: 1, stride: 0.375, atk: -1, t: 0 });
  assert.equal(wA.action, 'run');
  const rockDeg = Math.abs(wA.joints.weaponL[0] - wB.joints.weaponL[0]) / DEG;
  assert.ok(rockDeg >= 2.4 && rockDeg <= 3.6, `walk flower wand rock ${rockDeg.toFixed(2)}° (~3.0° = ±1.5°)`);

  // Idle: 2.78s gentle pluck nods head +2° and brightens strings
  const idleRest = evaluateHeroPose(mage, { move: 0, atk: -1, t: 0.1 });
  const idlePluck = evaluateHeroPose(mage, { move: 0, atk: -1, t: 0.5 / 0.36 }); // cycle = 0.5 peak
  assert.ok(idlePluck.stringGlow > idleRest.stringGlow + 0.5, `idle 2.78s pluck brightens strings (${idleRest.stringGlow.toFixed(2)} -> ${idlePluck.stringGlow.toFixed(2)})`);
  assert.ok((idlePluck.joints.head[0] - idleRest.joints.head[0]) / DEG > 1.2, 'idle pluck nods head ~+2°');

  // Normal attack: flower wand tilts -8° -> +14°, NEVER flung overhead!
  const atkWind = evaluateHeroPose(mage, { move: 0, atk: 0.19, t: 0 });
  const atkPush = evaluateHeroPose(mage, { move: 0, atk: 0.54, t: 0 });
  assert.equal(atkWind.action, 'attack');
  assert.ok(atkWind.joints.weaponL[0] / DEG <= -5 && atkWind.joints.weaponL[0] / DEG >= -10, `atk windup flower wand ${(atkWind.joints.weaponL[0] / DEG).toFixed(1)}° (~-8°)`);
  assert.ok(atkPush.joints.weaponL[0] / DEG >= 10 && atkPush.joints.weaponL[0] / DEG <= 16, `atk push flower wand ${(atkPush.joints.weaponL[0] / DEG).toFixed(1)}° (~+14°)`);

  // Anti-clipping FK check across idle, run, attack, s1, s2, ult: flower wand stays cradled in chest zone, never overhead!
  for (const [label, st] of [
    ['idle', { move: 0, atk: -1, t: 0 }],
    ['run', { move: 1, stride: 0.25, atk: -1, t: 0 }],
    ['atk_wind', { move: 0, atk: 0.2, t: 0 }],
    ['atk_hit', { move: 0, atk: 0.55, t: 0 }],
    ['s1', { move: 0, atk: -1, skill: 's1', skillProg: 0.5, t: 0 }],
    ['s2', { move: 0, atk: -1, skill: 's2', skillProg: 0.6, t: 0 }],
    ['ult', { move: 0, atk: -1, skill: 'ult', skillProg: 0.5, t: 0.2 }],
  ]) {
    const pose = evaluateHeroPose(mage, st);
    assert.ok(Math.abs(pose.joints.armL[0] - MAGE_CRADLE_POSE.armL[0]) < 22 * DEG, `${label}: left arm stays in flower wand cradle range (no club swing)`);
    const W = computePoseFK(mage, pose);
    const pb = geoBounds(mage.groups.weaponL, W.weaponL);
    const cy = (pb.minY + pb.maxY) * 0.5;
    assert.ok(cy >= 0.72 && cy <= 1.55, `${label}: flower wand center Y=${cy.toFixed(2)} stays cradled across chest, never overhead`);
  }

  // s1 wide-arm forward push: flower wand surges to +42°
  const s1 = evaluateHeroPose(mage, { move: 0, atk: -1, skill: 's1', skillProg: 0.55, t: 0 });
  assert.equal(s1.action, 's1');
  assert.ok(s1.joints.weaponL[0] / DEG >= 38 && s1.joints.weaponL[0] / DEG <= 45, `s1 push flower wand ${(s1.joints.weaponL[0] / DEG).toFixed(1)}° (~+42°)`);

  // s2 lift flower wand
  const s2 = evaluateHeroPose(mage, { move: 0, atk: -1, skill: 's2', skillProg: 0.60, t: 0 });
  assert.equal(s2.action, 's2');
  assert.ok(s2.joints.weaponL[0] / DEG <= -12, `s2 lifts flower wand (${(s2.joints.weaponL[0] / DEG).toFixed(1)}°)`);

  // ult: 7Hz tremolo (sin(t*44)*0.035), chest resonance ±1.2°, stringGlow up to 3.6x
  const tPos = Math.PI / (2 * 44);
  const tNeg = (3 * Math.PI) / (2 * 44);
  const uPos = evaluateHeroPose(mage, { move: 0, atk: -1, skill: 'ult', skillProg: 0.35, t: tPos });
  const uNeg = evaluateHeroPose(mage, { move: 0, atk: -1, skill: 'ult', skillProg: 0.35, t: tNeg });
  assert.equal(uPos.action, 'ult');
  assert.ok(uPos.tremolo > 0.02 && uNeg.tremolo < -0.02, `ult drives 7Hz tremolo (${uPos.tremolo.toFixed(4)} / ${uNeg.tremolo.toFixed(4)})`);
  const chestResDeg = Math.abs(uPos.joints.torso[1] - uNeg.joints.torso[1]) / DEG;
  assert.ok(chestResDeg >= 1.4 && chestResDeg <= 2.6, `ult chest resonance swing ${chestResDeg.toFixed(2)}° (~±1.2°)`);
  assert.ok(uPos.stringGlow >= 3.3 && uPos.stringGlow <= 3.7, `ult string glow peaks near 3.6x (${uPos.stringGlow.toFixed(2)})`);
});
