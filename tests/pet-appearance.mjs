import assert from 'node:assert/strict';
import { VERTEX_STRIDE } from '../dist/glkit.js';

// Check actual geometry so an unused palette constant cannot satisfy a model test.
export function checkColors(model, joint, ...colors) {
  const { buf, n } = model.groups[joint];
  const counts = new Map();
  for (let i = 0; i < n; i += VERTEX_STRIDE) {
    const rgb = (Math.round(buf[i + 6] * 255) << 16) |
      (Math.round(buf[i + 7] * 255) << 8) | Math.round(buf[i + 8] * 255);
    counts.set(rgb, (counts.get(rgb) || 0) + 1);
  }
  for (const color of colors) {
    const count = counts.get(parseInt(color, 16)) || 0;
    assert.ok(count >= 72, `${model.id}.${joint} has #${color} geometry (${count} vertices)`);
  }
}
