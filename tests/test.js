const assert = require('assert'); const M = require('../mohr.js');
const near = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t * Math.max(1, Math.abs(b)), a + ' vs ' + b);
const st = { sx: 80, sy: -40, txy: 30 }, r = M.analyze(st);
near(r.avg, 20); near(r.R, Math.sqrt(3600 + 900)); near(r.s1, 20 + 67.08203932499369, 1e-12); near(r.s2, 20 - 67.08203932499369, 1e-12);
near(r.thetaP, 0.5 * Math.atan(0.5) * 180 / Math.PI, 1e-12); near(r.thetaP, 13.2825, 1e-5);
// transform to principal direction gives s1, zero shear
const p = M.transform(st, r.thetaP); near(p.sx, r.s1, 1e-9); near(p.txy, 0, 1e-9); near(p.sy, r.s2, 1e-9);
// invariants
const q = M.transform(st, 37); near(q.sx + q.sy, 40); near(q.sx * q.sy - q.txy ** 2, 80 * -40 - 900, 1e-9);
// theta = 90 swaps
const w = M.transform(st, 90); near(w.sx, -40); near(w.sy, 80); near(w.txy, -30);
// max shear plane: normal stress = avg, shear = R
const s = M.transform(st, r.thetaS); near(s.sx, 20, 1e-9); near(Math.abs(s.txy), r.R, 1e-9);
// uniaxial: sx=100 only -> s1=100,s2=0,tmax=50, thetaP=0
const u = M.analyze({ sx: 100, sy: 0, txy: 0 }); near(u.s1, 100); near(u.s2, 0); near(u.tmax, 50); near(u.thetaP, 0);
// pure shear: s1=t, s2=-t, thetaP=45
const ps = M.analyze({ sx: 0, sy: 0, txy: 25 }); near(ps.s1, 25); near(ps.s2, -25); near(ps.thetaP, 45);
// von Mises uniaxial = sigma
near(M.vonMises2D({ sx: 100, sy: 0, txy: 0 }), 100);
assert.throws(() => M.analyze({ sx: NaN, sy: 0, txy: 0 }));
console.log('all mohr tests passed');
