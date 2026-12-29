/* chuyen-dong.js: hiệu ứng. Sơ đồ tự vẽ khi cuộn tới, token chạy trong biểu đồ hoạt động, pháo giấy, số đếm. */
const DONG = (function () {
  const $$ = (s, g) => [...(g || document).querySelectorAll(s)], bat = () => !document.documentElement.classList.contains('tinh') && !document.hidden;
  /* sơ đồ tự vẽ */
  const thay = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { thay.unobserve(e.target); veSoDo(e.target); } }), { threshold: .05 });
  function veSoDo(f) {
    if (!bat()) return;
    const n = $$('.ns', f), c = $$('.canh', f), d = Math.min(60, 700 / (n.length || 1));
    n.forEach((x, i) => { x.style.transformBox = 'fill-box'; x.style.transformOrigin = 'center'; x.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * d, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }); });
    c.forEach((x, i) => {
      const t = { duration: 480, delay: 160 + i * Math.min(70, 900 / c.length), easing: 'ease-out', fill: 'backwards' };
      if (x.classList.contains('dut')) return x.animate([{ opacity: 0 }, { opacity: 1 }], t);
      const l = x.getTotalLength() + 1; x.animate([{ strokeDasharray: `0 ${l}`, opacity: 0 }, { opacity: 1, offset: .15 }, { strokeDasharray: `${l} 0`, opacity: 1 }], t);
    });
  }
  /* chạy token: đúng luật của slide. Hành động và thanh ngang chờ đủ mọi cạnh vào, hình thoi chỉ chọn một cạnh ra */
  function chayToken(f, vet) {
    const svg = f.querySelector('svg'), ma = (+f.dataset.luot || 0) + 1; f.dataset.luot = ma; thay.unobserve(f); $$('.ns,.canh', f).forEach(x => x.getAnimations().forEach(y => y.finish()));
    $$('.token', f).forEach(x => x.remove()); $$('.sang', f).forEach(x => x.classList.remove('sang'));
    const N = {}; $$('.ns', f).forEach(g => { N[g.dataset.k] = { g, t: g.dataset.t, ten: $$('text', g).map(x => x.textContent).join(' '), vao: [], ra: [] }; });
    $$('.canh[data-a]', f).forEach(p => { const e = { p, a: N[p.dataset.a], b: N[p.dataset.b], tok: 0 }; if (e.a && e.b) { e.a.ra.push(e); e.b.vao.push(e); } });
    const con = () => +f.dataset.luot === ma && f.isConnected, dau = []; let song = 0, buoc = 0, het = false;
    const ghi = s => { vet.textContent = dau.join(' → ') + (s ? (dau.length ? '. ' : '') + s : ''); };
    const ket = s => { if (het) return; het = true; $$('.token', f).forEach(x => x.remove()); $$('.sang', f).forEach(x => x.classList.remove('sang')); ghi(s); };
    const tat = () => { if (!het && song === 0) ket(Object.values(N).some(n => n.vao.some(e => e.tok)) ? 'Bị kẹt: có nút chờ mãi không đủ token.' : 'Mọi luồng đã dừng.'); };
    const chop = (n, ms) => { n.g.classList.add('sang'); setTimeout(() => n.g.classList.remove('sang'), ms); };
    function gui(e) {
      song++; const l = e.p.getTotalLength(), T = (320 + l * 3.2) * (.75 + Math.random() * .6), c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('r', 7); c.setAttribute('class', 'token'); e.p.parentNode.appendChild(c); const t0 = performance.now();
      (function di(t) {
        if (!con() || het) return c.remove();
        const k = Math.min(1, Math.max(0, (t - t0) / T)), q = e.p.getPointAtLength(l * k); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y);
        if (k < 1) return requestAnimationFrame(di); c.remove(); song--; toi(e); tat();
      })(t0);
    }
    function toi(e) {
      const n = e.b; if (++buoc > 80) return ket('Dừng vì lặp quá lâu.');
      if (n.t === 'final') { chop(n, 900); return ket('Token chạm nút kết thúc, mọi luồng dừng.'); }
      if (n.t === 'flow') { chop(n, 600); return; }
      if (n.t === 'dec') { chop(n, 350); return n.ra.length && gui(n.ra[Math.floor(Math.random() * n.ra.length)]); }
      e.tok++; if (!n.vao.every(x => x.tok > 0)) return; n.vao.forEach(x => x.tok--);
      if (n.t === 'bar') { chop(n, 350); return n.ra.forEach(gui); }
      song++; const T = 420 + Math.random() * 700; chop(n, T); dau.push(n.ten); ghi();
      setTimeout(() => { if (!con() || het) return; song--; n.ra.forEach(gui); tat(); }, T);
    }
    ghi(''); Object.values(N).filter(n => n.t === 'init').forEach(n => { chop(n, 400); n.ra.forEach(gui); });
  }
  function trangTri(goc) {
    if (document.body.classList.contains('dang-thi')) return;
    $$('figure.sd:not([data-xong])', goc).forEach(f => {
      f.dataset.xong = 1; thay.observe(f);
      const c = f.closest('.cau'), chuaGiai = c && c.dataset.id && c.querySelector('[data-lam=kiem]');
      if (chuaGiai || !f.querySelector('[data-t=init]') || !f.querySelector('.canh') || f.querySelector('[data-t=state]')) return;
      f.insertAdjacentHTML('beforeend', '<div class="sd-chay"><button class="nut" type="button">Xem token chạy</button><span class="vet" aria-live="polite"></span></div>');
      const b = f.querySelector('.sd-chay .nut'); b.onclick = () => { b.textContent = 'Chạy lại'; chayToken(f, f.querySelector('.vet')); };
    });
  }
  /* pháo giấy */
  function phao(x, y, n) {
    if (!bat()) return; let c = document.getElementById('phao'); if (!c) { c = document.createElement('canvas'); c.id = 'phao'; document.body.append(c); }
    const W = c.width = innerWidth, H = c.height = innerHeight, g = c.getContext('2d'), M = ['#ff6f9d', '#ffd166', '#ffa9c6', '#e0316f', '#ffffff'];
    const h = [...Array(n || 90)].map((_, i) => { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 6 + Math.random() * 10; return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, q: (Math.random() - .5) * .4, s: 11 + Math.random() * 9, m: M[i % 5], k: i % 3 }; });
    const t0 = performance.now(); (function ve(t) {
      const s = (t - t0) / 1900; g.clearRect(0, 0, W, H); if (s >= 1) return c.remove(); g.globalAlpha = Math.min(1, (1 - s) * 2.5);
      h.forEach(p => { p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.q; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.m; g.beginPath(); const r = p.s / 2; if (p.k === 0) { g.ellipse(0, r * .45, r * .75, r * .6, 0, 0, 7); for (const [a, b] of [[-.85, -.3], [-.3, -.8], [.3, -.8], [.85, -.3]]) { g.moveTo(a * r + r * .28, b * r); g.arc(a * r, b * r, r * .28, 0, 7); } } else if (p.k === 1) { g.moveTo(0, r); g.bezierCurveTo(-r * 2, -r * .4, -r * .8, -r * 1.4, 0, -r * .5); g.bezierCurveTo(r * .8, -r * 1.4, r * 2, -r * .4, 0, r); } else { g.ellipse(0, 0, r, r * .5, 0, 0, 7); g.moveTo(r * .8, 0); g.lineTo(r * 1.6, -r * .5); g.lineTo(r * 1.6, r * .5); } g.fill(); g.restore(); });
      requestAnimationFrame(ve);
    })(t0);
  }
  /* số đếm lên */
  function dem(el, tu, den, viet) {
    if (!el) return; if (!bat()) { el.textContent = viet(den); return; }
    const t0 = performance.now(), T = 900; (function b(t) { const k = Math.min(1, Math.max(0, (t - t0) / T)); el.textContent = viet(k === 1 ? den : tu + (den - tu) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(b); })(t0);
  }
  /* mèo ở góc: phản ứng khi làm bài, bấm vào thì nhắc một ý trong bài */
  let hen = 0, buon = 0, mach = () => '';
  const goc = document.getElementById('meo-goc'), noi = document.getElementById('meo-noi');
  const veMeo = (m, t, a) => { goc.innerHTML = '<svg viewBox="-36 -76 72 82" aria-hidden="true">' + meo(0, 2, { m, t, a }) + '</svg>'; };
  const ngoi = () => { noi.hidden = true; veMeo('mo'); clearTimeout(buon); buon = setTimeout(() => veMeo('ngu'), 45000); };
  function meoNoi(m, s, lau) { if (goc.hidden) return; clearTimeout(hen); clearTimeout(buon); veMeo(m, m === 'vui' ? 'len' : '', m === 'vui' ? 'nhay' : ''); noi.textContent = s; noi.hidden = false; hen = setTimeout(ngoi, lau || 2600); }
  function meoGoc(b) { const doi = goc.hidden === b; goc.hidden = !b; if (!b) noi.hidden = true; else if (doi || !goc.innerHTML) ngoi(); }
  goc.addEventListener('click', () => { const s = mach(), o = document.createElement('i'); o.innerHTML = s; const r = goc.getBoundingClientRect(); phao(r.left + r.width / 2, r.top, 14); meoNoi('vui', 'Meo! Nhớ nhé: ' + o.textContent, 9000); });
  addEventListener('pointermove', e => { if (!bat()) return; const x = (e.clientX / innerWidth - .5) * 4, y = (e.clientY / innerHeight - .5) * 3; document.documentElement.style.setProperty('--mx', x + 'px'); document.documentElement.style.setProperty('--my', y + 'px'); }, { passive: true });
  document.getElementById('hang-meo').innerHTML = [['muop', 'ngu'], ['mun', 'mo'], ['bong', 'ngu'], ['xam', 'vui'], ['muop', 'mo']].map(([c, m], i) => '<svg viewBox="-34 -66 68 68">' + meo(0, 1, { c, m, l: i % 2 }) + '</svg>').join('');
  new MutationObserver(() => trangTri(document.getElementById('trang'))).observe(document.getElementById('trang'), { childList: true, subtree: true });
  return { bat, phao, dem, trangTri, meoNoi, meoGoc, meoMach: f => { mach = f; } };
})();
