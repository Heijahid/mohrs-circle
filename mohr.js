/* Plane stress. Tension +. tau_xy positive = shear on +x face acting in +y direction. Angles in degrees, counter-clockwise. */
(function (root) {
  const D = Math.PI / 180;
  function analyze({ sx, sy, txy }) {
    if (![sx, sy, txy].every(Number.isFinite)) throw new Error('Enter numbers for σx, σy, τxy');
    const avg = (sx + sy) / 2, h = (sx - sy) / 2, R = Math.hypot(h, txy), thetaP = 0.5 * Math.atan2(txy, h) / D;
    return { avg, R, s1: avg + R, s2: avg - R, tmax: R, thetaP, thetaS: thetaP - 45, sAtMaxShear: avg };
  }
  function transform({ sx, sy, txy }, thetaDeg) {
    const t = 2 * thetaDeg * D, c = Math.cos(t), s = Math.sin(t), avg = (sx + sy) / 2, h = (sx - sy) / 2;
    return { sx: avg + h * c + txy * s, sy: avg - h * c - txy * s, txy: -h * s + txy * c };
  }
  function vonMises2D({ sx, sy, txy }) { return Math.sqrt(sx * sx - sx * sy + sy * sy + 3 * txy * txy); }
  const api = { analyze, transform, vonMises2D }; if (typeof module !== 'undefined') module.exports = api; else root.MOHR = api;
})(typeof window !== 'undefined' ? window : globalThis);
