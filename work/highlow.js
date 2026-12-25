if (f.type === 'cabinet' && f.name === '高低柜') {
  // 沙发后 3m 高低柜：两侧高柜（下实木门 + 上玻璃门），中间矮柜（实木门 + 石材台面）
  const W = w, zF = d / 2 - .02, bzL = -d / 2, bayW = W / 3, cxS = -W / 3, cxN = W / 3;
  const body = woodM(c), inner = woodM(darker(c, .55)), deep = mat('#2a2420', {roughness: .75});
  const stone = mat('#e8e1d3', {roughness: .22, metalness: .02});
  const frameM = woodM(darker(c, .9));
  const brass = mat('#b08a55', {metalness: .72, roughness: .28});
  const warm = glowMat('#fff5e2', '#ffdca4', 1.35);
  const hlGlass = mat('#cfe0e2', {roughness: .05, metalness: .1, transparent: true, opacity: .14, side: THREE.DoubleSide});
  const hlShelf = mat('#d7e7e9', {roughness: .06, transparent: true, opacity: .28, side: THREE.DoubleSide});
  const plain = (gw, gh, gd, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, gd), m); o.position.set(x, y + gh / 2, z); g.add(o); return o; };

  // 踢脚 + 通长地柜（实木门，台面高 0.90 m）
  g.add(box(W - .02, .08, d - .09, deep, 0, 0, -.035));
  g.add(box(W, .79, d - .02, body, 0, .08, -.01));
  for (const cx of [cxS, 0, cxN]) fronts(g, cx - bayW / 2 + .004, .08, bayW - .008, .79, zF, 2, 1, body, 'bar', .72);
  // 石材台面（贯穿三格，兼作高柜玻璃门下的腰线）
  g.add(rbox(W + .02, .03, d + .012, stone, 0, .87, .004, .006));

  // 两侧高柜（0.90–2.42 m）：木框玻璃门 + 玻璃层板 + 层板灯
  for (const cx of [cxS, cxN]) {
    g.add(box(bayW, 1.50, .016, inner, cx, .90, bzL + .008));
    for (const s of [-1, 1]) g.add(box(.018, 1.50, d - .02, body, cx + s * (bayW / 2 - .009), .90, -.01));
    g.add(box(bayW, .02, d - .02, body, cx, 2.38, -.01));
    g.add(rbox(bayW + .02, .02, d + .012, woodM(darker(c, .8)), cx, 2.40, .002, .005));
    const sw = bayW - .05;
    for (const y of [1.38, 1.86]) {
      plain(sw, .012, .30, hlShelf, cx, y, -.02);
      g.add(box(sw, .014, .006, brass, cx, y, .13));
    }
    for (const y of [2.366, 1.366, 1.846]) g.add(box(sw - .05, .008, .018, warm, cx, y, .10));
    // 两扇木框玻璃门
    for (const [a, b] of [[cx - bayW / 2 + .002, cx - .002], [cx + .002, cx + bayW / 2 - .002]]) {
      const dw = b - a, y0 = .902, dh = 1.496, dc = (a + b) / 2, zc = .189;
      g.add(box(.042, dh, .022, frameM, a + .021, y0, zc), box(.042, dh, .022, frameM, b - .021, y0, zc));
      g.add(box(dw - .084, .042, .022, frameM, dc, y0, zc), box(dw - .084, .042, .022, frameM, dc, y0 + dh - .042, zc));
      plain(dw - .08, dh - .08, .006, hlGlass, dc, y0 + .04, zc);
    }
    pull(g, .22, true, cx - .06, 1.12, .20);
    pull(g, .22, true, cx + .06, 1.12, .20);
  }

  /* ---------- 陈设 ---------- */
  const hlCols = ['#463830', '#d5bea1', '#465b5b', '#ad5938', '#eddfc7', '#32353e', '#98845d', '#6d7f6a'];
  const bookRow = (x0, x1, y, z) => { let x = x0; while (x < x1 - .02) { const bw = .024 + R() * .022, bh = .17 + R() * .09; if (x + bw > x1) break; g.add(box(bw, bh, .15, mat(hlCols[Math.floor(R() * hlCols.length)], {roughness: .82}), x + bw / 2, y, z)); x += bw + .003; } };
  const bookStack = (x, y, z, n, w0 = .24) => { let yy = y; for (let i = 0; i < n; i++) { const bw = w0 - i * .02, bh = .022 + R() * .012; g.add(box(bw, bh, .16 - i * .012, mat(hlCols[(i * 2 + 1) % hlCols.length], {roughness: .82}), x + (R() - .5) * .02, yy, z)); yy += bh; } };
  const artFrame = (x, y, z, ww, hh, artCol, tilt = -.10) => {
    const fr = new THREE.Group();
    fr.add(box(ww, hh, .022, woodM('#3a3027'), 0, 0, 0), box(ww - .05, hh - .05, .004, mat(artCol, {roughness: .85}), 0, .025, .012));
    fr.position.set(x, y, z); fr.rotation.x = tilt; g.add(fr);
  };
  const knot = (x, y, z, s = 1) => {
    g.add(cyl(.05 * s, .055 * s, .028 * s, mat('#2f2b28', {roughness: .35}), x, y, z, 24));
    const o = new THREE.Mesh(new THREE.TorusKnotGeometry(.052 * s, .017 * s, 72, 8), brass); o.position.set(x, y + .028 * s + .078 * s, z); g.add(o);
  };
  const potPlant = (x, y, z, s = 1) => {
    g.add(cyl(.055 * s, .042 * s, .095 * s, mat('#e9e2d5', {roughness: .35}), x, y, z, 20));
    g.add(cyl(.05 * s, .05 * s, .012 * s, mat('#3a2e24', {roughness: .9}), x, y + .082 * s, z, 20));
    for (let k = 0; k < 7; k++) {
      const a = k * .9, rr = .034 * s;
      const o = blob(.026 * s, .07 * s, .017 * s, mat(['#5d7f54', '#6f9560', '#4e6e48'][k % 3], {roughness: .8}), x + Math.cos(a) * rr, y + .135 * s + (k % 2) * .02 * s, z + Math.sin(a) * rr, 12);
      o.rotation.z = Math.cos(a) * .45; o.rotation.x = Math.sin(a) * .45; g.add(o);
    }
  };
  const bowlStack = (x, y, z, r, col, n) => { const bm = mat(col, {roughness: .2, side: THREE.DoubleSide}); for (let k = 0; k < n; k++) g.add(lathe([[0, 0], [r * .45, 0], [r * .62, .012], [r * .92, r * .58], [r, r * .72]], bm, x, y + k * .022, z, 24)); };
  const candle = (x, y, z) => {
    g.add(cyl(.03, .034, .095, brass, x, y, z, 18), cyl(.013, .013, .075, mat('#f2ead9', {roughness: .6}), x, y + .09, z, 12), blob(.011, .018, .011, glowMat('#ffe6b0', '#ffb347', 1.4), x, y + .172, z, 10));
  };
  const fruitBowl = (x, y, z) => {
    g.add(lathe([[0, 0], [.055, 0], [.09, .02], [.125, .055], [.13, .062]], mat('#d9d2c5', {roughness: .25, side: THREE.DoubleSide}), x, y, z, 28));
    [['#d98c4a', -.05, .02, .07], ['#c9ad4f', .035, .03, .07], ['#b5463a', .01, -.04, .07], ['#8fa85e', -.02, .0, .105]].forEach(([col, ox, oz, oy]) => g.add(blob(.038, .036, .038, mat(col, {roughness: .45}), x + ox, y + oy, z + oz, 14)));
  };

  // 中间矮柜台面：相框 + 果盘 + 花瓶
  artFrame(-.24, .90, -.09, .32, .40, '#d9cfbf');
  fruitBowl(.02, .90, .02);
  vase(g, .28, .90, -.03, .075, .25, '#e9e2d6', R, true);

  // 南侧高柜（靠窗）陈设
  const y1 = .90, y2 = 1.392, y3 = 1.872;
  bookRow(cxS - .43, cxS - .06, y1, -.03);
  vase(g, cxS + .16, y1, -.03, .062, .24, '#d9cdb9', R, true);
  knot(cxS + .35, y1, -.01, .9);
  vase(g, cxS - .30, y2, -.04, .055, .27, '#9db7a6', R, false);
  vase(g, cxS - .13, y2, -.02, .05, .20, '#e7dcc8', R, false);
  vase(g, cxS + .03, y2, -.05, .045, .32, '#c08a5e', R, false);
  bookStack(cxS + .29, y2, -.02, 4, .24);
  artFrame(cxS - .30, y3, -.06, .30, .38, '#b8c2bd');
  vase(g, cxS - .02, y3, -.03, .06, .26, '#efe8db', R, true);
  bookRow(cxS + .14, cxS + .44, y3, -.03);

  // 北侧高柜（靠餐厅）陈设
  bookRow(cxN - .43, cxN - .04, y1, -.03);
  potPlant(cxN + .17, y1, -.02, 1);
  bookStack(cxN + .35, y1, -.02, 3, .22);
  bowlStack(cxN - .30, y2, -.03, .085, '#b7cdbf', 4);
  vase(g, cxN + .02, y2, -.03, .06, .28, '#e8dfd0', R, true);
  candle(cxN + .28, y2, -.03);
  candle(cxN + .39, y2, -.03);
  vase(g, cxN - .32, y3, -.03, .065, .25, '#9db7a6', R, false);
  bookRow(cxN - .14, cxN + .22, y3, -.03);
  knot(cxN + .36, y3, -.01, .9);
  break;
}
