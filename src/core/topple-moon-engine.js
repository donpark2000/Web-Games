// The moon lander's engine, for its hum (Q121, site 11.10): how hard it works as it flies. Kept
// apart from topple-moon.js, whose text the blast ball's list is fingerprinted by (a change
// there means running the star tool again, though this changes no scene).

// How hard it works, 0-1 (the hum's lift): steered (still gliding to where it's steered: 1
// from LIFT_STEER m off) or turning (its speed not yet the ring's, as topple-moon.js flyStep
// eases it: 1 just as it turns).
export const LIFT_STEER = 0.6;
export function engineLift(f) {
  const steer = Math.abs(f.zT - f.z) / LIFT_STEER, turn = f.speed > 0 ? Math.abs(f.ringV - f.vx) / (2 * f.speed) : 0;
  return Math.min(1, Math.max(steer, turn)) || 0;
}
