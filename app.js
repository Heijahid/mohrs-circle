(function () {
  const $ = id => document.getElementById(id), v = id => parseFloat($(id).value);
  const f = (x, d = 3) => { const s = x.toFixed(d); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };
  function draw(st, r, th) {
    const cv = $('cv'), dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = 320; cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d'); c.scale(dpr, dpr); c.clearRect(0, 0, W, H);
    const pad = 40, R = Math.max(r.R, 1e-9), xmin = r.avg - R, xmax = r.avg + R, sc = Math.min((W - 2 * pad) / (2 * R), (H - 2 * pad) / (2 * R)) * 0.95;
    const X = s => W / 2 + (s - r.avg) * sc, Y = t => H / 2 - t * sc;
    c.strokeStyle = '#99a'; c.lineWidth = 1; c.beginPath(); c.moveTo(10, Y(0)); c.lineTo(W - 10, Y(0)); c.stroke();
    const x0 = X(0); if (x0 > 10 && x0 < W - 10) { c.beginPath(); c.moveTo(x0, 10); c.lineTo(x0, H - 10); c.stroke(); }
    c.strokeStyle = '#1d4e89'; c.lineWidth = 2; c.beginPath(); c.arc(X(r.avg), Y(0), R * sc, 0, 2 * Math.PI); c.stroke();
    const pt = (s, t, col, lab) => { c.fillStyle = col; c.beginPath(); c.arc(X(s), Y(t), 4, 0, 7); c.fill(); c.fillText(lab, X(s) + 6, Y(t) - 6); };
    c.font = '12px sans-serif'; pt(st.sx, st.txy, '#c0392b', `X (${f(st.sx, 1)}, ${f(st.txy, 1)})`); pt(st.sy, -st.txy, '#c0392b', `Y (${f(st.sy, 1)}, ${f(-st.txy, 1)})`);
    c.strokeStyle = '#c0392b'; c.beginPath(); c.moveTo(X(st.sx), Y(st.txy)); c.lineTo(X(st.sy), Y(-st.txy)); c.stroke();
    pt(r.s1, 0, '#1b7f3b', 'σ1 ' + f(r.s1, 2)); pt(r.s2, 0, '#1b7f3b', 'σ2 ' + f(r.s2, 2)); pt(r.avg, r.R, '#7d3c98', 'τmax ' + f(r.R, 2));
    const q = MOHR.transform(st, th); pt(q.sx, q.txy, '#e67e22', `θ=${th}°`);
  }
  function run() {
    $('err').textContent = '';
    try {
      const st = { sx: v('sx'), sy: v('sy'), txy: v('txy') }, th = v('th') || 0, r = MOHR.analyze(st), q = MOHR.transform(st, th);
      $('res').innerHTML = `<table><tbody>
      <tr><td>Centre σavg</td><td>${f(r.avg)}</td></tr><tr><td>Radius R = τmax</td><td>${f(r.R)}</td></tr>
      <tr><td>σ1 (max principal)</td><td><b>${f(r.s1)}</b></td></tr><tr><td>σ2 (min principal)</td><td><b>${f(r.s2)}</b></td></tr>
      <tr><td>Principal angle θp (σ1 direction from x, ccw)</td><td>${f(r.thetaP, 2)}°</td></tr>
      <tr><td>Max shear plane θs</td><td>${f(r.thetaS, 2)}° (normal stress = ${f(r.avg)})</td></tr>
      <tr><td>Von Mises (plane stress)</td><td>${f(MOHR.vonMises2D(st))}</td></tr>
      <tr><td colspan="2"><b>On a plane rotated θ = ${th}° ccw</b></td></tr>
      <tr><td>σx′ / σy′ / τx′y′</td><td>${f(q.sx)} / ${f(q.sy)} / ${f(q.txy)}</td></tr></tbody></table>`;
      draw(st, r, th);
    } catch (e) { $('err').textContent = e.message; }
  }
  ['sx', 'sy', 'txy', 'th'].forEach(i => $(i).addEventListener('input', run)); window.addEventListener('resize', run); run();
})();
