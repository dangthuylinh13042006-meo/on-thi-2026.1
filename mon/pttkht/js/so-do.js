/* so-do.js: vẽ sơ đồ UML bằng SVG, không cần mạng.
   G(nodes, edges)  : use case, hoạt động, lớp, đối tượng, trạng thái
   S(parts, rows)   : biểu đồ tuần tự */
(function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const tw = (s, f) => s.length * f * 0.56;
  function wrap(s, w, f) {
    const out = [];
    String(s).split('\n').forEach(par => {
      let line = '';
      par.split(' ').forEach(x => {
        const t = line ? line + ' ' + x : x;
        if (tw(t, f) > w && line) { out.push(line); line = x; } else line = t;
      });
      out.push(line);
    });
    return out;
  }
  function text(x, y, lines, f, o) {
    o = o || {};
    const lh = f * 1.25, y0 = o.top ? y + f : y - (lines.length - 1) * lh / 2 + f * 0.35;
    return lines.map((l, i) => `<text x="${x}" y="${(y0 + i * lh).toFixed(1)}" font-size="${f}" text-anchor="${o.a || 'middle'}"${o.b ? ' font-weight="600"' : ''}${o.i ? ' font-style="italic"' : ''}${o.u ? ' text-decoration="underline"' : ''}>${esc(l)}</text>`).join('');
  }
  let uid = 0;
  function frame(w, h, body, cap) {
    const k = 'm' + (++uid);
    body = body.replace(/url\(#/g, 'url(#' + k);
    const mk = (id, vb, w0, h0, rx, d, cls) => `<marker id="${k}${id}" viewBox="${vb}" markerWidth="${w0}" markerHeight="${h0}" refX="${rx}" refY="6" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="${d}" class="${cls}"/></marker>`;
    const defs = '<defs>' +
      mk('arr', '0 0 12 12', 11, 11, 11, 'M1,1 L11,6 L1,11', 'mk-open') +
      mk('fil', '0 0 12 12', 11, 11, 11, 'M1,1 L11,6 L1,11 Z', 'mk-fill') +
      mk('tri', '0 0 14 12', 15, 13, 13, 'M1,1 L13,6 L1,11 Z', 'mk-hollow') +
      mk('dia', '0 0 20 12', 18, 11, 19, 'M1,6 L10,1 L19,6 L10,11 Z', 'mk-fill') +
      mk('agg', '0 0 20 12', 18, 11, 19, 'M1,6 L10,1 L19,6 L10,11 Z', 'mk-hollow') + '</defs>';
    return `<figure class="sd"><div class="sd-cuon"><svg viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" role="img" aria-label="${esc(cap || 'Sơ đồ UML')}">${defs}${body}</svg></div>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  }
  const F = 13;
  /* node: [loại, x, y, nhãn, rộng, cao] với (x,y) là tâm */
  function size(n) {
    const [t, , , l, w, h] = n;
    switch (t) {
      case 'init': return [18, 18];
      case 'final': case 'flow': case 'hist': return [22, 22];
      case 'dec': { const q = tw(l || '', 12); return [q && q <= 115 ? Math.max(w || 0, q * 1.4) : w || 30, h || 26]; }
      case 'bar': return [w || 6, h || 90];
      case 'actor': return [44, 62];
      case 'uc': { const W = w || 120; return [W, h || Math.max(42, wrap(l, W * 0.74, F).length * 17 + 20)]; }
      case 'cls': {
        const p = l.split('|').map(s => s.split(';').filter(Boolean));
        const W = w || Math.max(70, ...p.flat().map(s => tw(s, F) + 18));
        return [W, h || p.reduce((a, s) => a + Math.max(s.length * 17, 6) + 10, 0)];
      }
      case 'obj': { const L = l.split('\n'); return [w || Math.max(...L.map(s => tw(s, F))) + 20, h || L.length * 17 + 14]; }
      case 'note': case 'sys': return [w || 120, h || 50];
      case 'time': return [26, 32];
      case 'txt': return [w || tw(l, F), h || 18];
      default: { const W = w || Math.min(Math.max(tw(l || '', F) + 24, 44), 170); return [W, h || wrap(l || '', W - 14, F).length * 17 + 16]; }
    }
  }
  function draw(n) {
    const [t, x, y, l] = n, [w, h] = size(n), L = x - w / 2, T = y - h / 2;
    const r = (c, rx) => `<rect x="${L}" y="${T}" width="${w}" height="${h}" rx="${rx || 0}" class="${c}"/>`;
    switch (t) {
      case 'init': return `<circle cx="${x}" cy="${y}" r="9" class="den"/>`;
      case 'final': return `<circle cx="${x}" cy="${y}" r="11" class="hop"/><circle cx="${x}" cy="${y}" r="6.5" class="den"/>`;
      case 'flow': return `<circle cx="${x}" cy="${y}" r="11" class="hop"/><path d="M${x - 7},${y - 7}L${x + 7},${y + 7}M${x + 7},${y - 7}L${x - 7},${y + 7}" class="net"/>`;
      case 'hist': return `<circle cx="${x}" cy="${y}" r="11" class="hop"/>` + text(x, y, [l || 'H'], 12);
      case 'dec': return `<path d="M${x},${T}L${L + w},${y}L${x},${T + h}L${L},${y}Z" class="hop"/>` + (l ? text(x, y, tw(l, 12) <= 115 ? [l] : wrap(l, w * 0.66, 12), 12) : '');
      case 'bar': return `<rect x="${L}" y="${T}" width="${w}" height="${h}" class="den"/>`;
      case 'actor': return `<g class="net"><circle cx="${x}" cy="${T + 9}" r="8" class="hop"/><path d="M${x},${T + 17}V${T + 40}M${x - 15},${T + 25}H${x + 15}M${x},${T + 40}L${x - 12},${T + 58}M${x},${T + 40}L${x + 12},${T + 58}"/></g>` + text(x, T + 61, wrap(l, 110, F), F, { top: 1 });
      case 'uc': return `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}" class="hop"/>` + text(x, y, wrap(l, w * 0.74, F), F);
      case 'sys': return r('khung', 3) + text(x, T + 4, [l], F, { top: 1, b: 1 });
      case 'cls': {
        const p = l.split('|').map(s => s.split(';').filter(Boolean)); let yy = T, o = r('hop');
        p.forEach((s, i) => {
          const hh = Math.max(s.length * 17, 6) + 10;
          if (i) o += `<path d="M${L},${yy}H${L + w}" class="net"/>`;
          s.forEach((q, j) => {
            const it = q[0] === '/' && q.slice(-1) === '/', un = q[0] === '_';
            q = it ? q.slice(1, -1) : un ? q.slice(1) : q;
            o += text(i ? L + 8 : x, yy + 5 + j * 17, [q], F, { top: 1, a: i ? 'start' : 'middle', b: !i, i: it, u: un });
          });
          yy += hh;
        });
        return o;
      }
      case 'obj': return r('hop') + text(x, y, l.split('\n'), F, { u: 1 });
      case 'note': return `<path d="M${L},${T}H${L + w - 10}L${L + w},${T + 10}V${T + h}H${L}Z" class="ghi"/>` + text(x, y, wrap(l, w - 14, 12), 12);
      case 'time': return `<path d="M${L},${T}H${L + w}L${L},${T + h}H${L + w}Z" class="hop"/>` + text(x, T + h + 1, wrap(l || '', 110, 12), 12, { top: 1 });
      case 'send': return `<path d="M${L},${T}H${L + w - 12}L${L + w},${y}L${L + w - 12},${T + h}H${L}Z" class="hop"/>` + text(x - 4, y, wrap(l, w - 20, F), F);
      case 'recv': return `<path d="M${L},${T}H${L + w}V${T + h}H${L}L${L + 12},${y}Z" class="hop"/>` + text(x + 5, y, wrap(l, w - 20, F), F);
      case 'txt': return text(x, y, [l], F, { b: 1 });
      case 'lane': return `<path d="M${x},${y}V${y + (n[5] || 200)}" class="lan"/>`;
      case 'state': return r('hop', 12) + text(x, y, wrap(l, w - 14, F), F);
      default: return r('hop', 8) + text(x, y, wrap(l || '', w - 14, F), F);
    }
  }
  function clip(n, px, py) {
    const [t, x, y] = n, [w, h] = size(n); let dx = px - x, dy = py - y;
    if (t === 'bar') return w > h ? [Math.min(Math.max(px, x - w / 2 + 4), x + w / 2 - 4), y + (dy > 0 ? h / 2 : -h / 2)] : [x + (dx > 0 ? w / 2 : -w / 2), Math.min(Math.max(py, y - h / 2 + 4), y + h / 2 - 4)];
    if (!dx && !dy) return [x, y];
    if (t === 'uc') { const k = 1 / Math.hypot(dx / (w / 2), dy / (h / 2)); return [x + dx * k, y + dy * k]; }
    if (['init', 'final', 'flow', 'hist'].includes(t)) { const d = Math.hypot(dx, dy); return [x + dx / d * w / 2, y + dy / d * w / 2]; }
    if (t === 'dec') { const k = 1 / (Math.abs(dx) / (w / 2) + Math.abs(dy) / (h / 2)); return [x + dx * k, y + dy * k]; }
    let ww = w / 2, hu = h / 2, hd = h / 2;
    if (t === 'actor') { const q = wrap(n[3], 110, F); hu = 33; hd = 36 + 16 * q.length; ww = dy > 0 && Math.abs(dy) > Math.abs(dx) ? Math.max(24, ...q.map(v => tw(v, F) / 2)) : 24; }
    const k = Math.min(dx ? ww / Math.abs(dx) : 1e9, dy ? (dy > 0 ? hd : hu) / Math.abs(dy) : 1e9);
    return [x + dx * k, y + dy * k];
  }
  const OPS = {
    '>': [0, '', 'arr'], '-': [0, '', ''], '~>': [1, '', 'arr'], '--': [1, '', ''],
    '^': [0, '', 'tri'], '*-': [0, 'dia', ''], '%-': [0, 'agg', '']
  };
  window.G = function (nodes, edges, cap) {
    let body = '', lab = '', nen = '';
    const box = [1e9, 1e9, -1e9, -1e9], ext = (a, b, c, d) => { box[0] = Math.min(box[0], a); box[1] = Math.min(box[1], b); box[2] = Math.max(box[2], c); box[3] = Math.max(box[3], d); };
    const ks = Object.keys(nodes);
    ks.forEach(k => {
      const n = nodes[k], [w, h] = size(n);
      if (n[0] === 'lane') { ext(n[1], n[2], n[1], n[2] + (n[5] || 200)); return; }
      let ew = w / 2, d = h / 2;
      if (n[0] === 'actor') { const q = wrap(n[3], 110, F); ew = Math.max(ew, ...q.map(s => tw(s, F) / 2)); d += q.length * 16 + 4; }
      if (n[0] === 'time') { ew = 55; d += wrap(n[3] || '', 110, 12).length * 16; }
      ext(n[1] - ew, n[2] - h / 2, n[1] + ew, n[2] + d);
    });
    ks.filter(k => ['sys', 'lane'].includes(nodes[k][0])).forEach(k => body += draw(nodes[k]));
    (edges || []).forEach(e => {
      const m = e.match(/^(\w+?)(\*-|%-|~>|--|>|\^|-)(\w+)(?:@([\d.,; -]+?))?(?::([\s\S]*))?$/);
      if (!m) throw Error('Cạnh sai cú pháp: ' + e);
      const a = nodes[m[1]], b = nodes[m[3]], [dash, ms, me] = OPS[m[2]];
      if (!a || !b) throw Error('Thiếu nút: ' + e);
      const via = m[4] ? m[4].split(';').map(p => p.split(',').map(Number)) : [];
      const c1 = via[0] || [b[1], b[2]], c2 = via[via.length - 1] || [a[1], a[2]];
      let p = clip(a, c1[0], c1[1]), q = clip(b, c2[0], c2[1]);
      if (!via.length) { if (a[0] === 'bar') q = clip(b, p[0], p[1]); if (b[0] === 'bar') p = clip(a, q[0], q[1]); }
      const pts = [p, ...via, q];
      via.forEach(v => ext(v[0], v[1], v[0], v[1]));
      body += `<path d="M${pts.map(z => z.map(v => v.toFixed(1)).join(',')).join('L')}" class="canh${dash ? ' dut' : ''}" data-a="${m[1]}" data-b="${m[3]}"${ms ? ` marker-start="url(#${ms})"` : ''}${me ? ` marker-end="url(#${me})"` : ''}/>`;
      if (m[5]) {
        const s = m[5].split('|'), three = s.length === 3, mid = three ? s[1] : s[0];
        if (mid) {
          let bi = 0, bl = -1;
          for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); if (d > bl) { bl = d; bi = i; } }
          const u = pts[bi], v = pts[bi + 1], L = wrap(mid, 175, 12), W = Math.max(...L.map(z => tw(z, 12))) + 6, H = L.length * 15 + 2;
          const hor = Math.abs(u[1] - v[1]) < 12;
          const ver = Math.abs(u[0] - v[0]) < 12;
          const x = (u[0] + v[0]) / 2 + (ver ? W / 2 + 4 : 0), y = (u[1] + v[1]) / 2 - (hor ? H / 2 + 3 : 0);
          if (!ver) nen += `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" class="nen"/>`; lab += text(x, y, L, 12);
          ext(x - W / 2, y - H / 2, x + W / 2, y + H / 2);
        }
        if (three) {
          const put = (pt, to, t, mk) => {
            if (!t) return; const d = Math.hypot(to[0] - pt[0], to[1] - pt[1]) || 1, ux = (to[0] - pt[0]) / d, uy = (to[1] - pt[1]) / d;
            const off = mk ? 30 : 16, x = pt[0] + ux * (off + Math.abs(ux) * tw(t, 12) / 2) - uy * 12, y = pt[1] + uy * (off + Math.abs(ux) * tw(t, 12) / 2) - Math.abs(ux) * 13;
            lab += text(x, y, [t], 12); ext(x - tw(t, 12) / 2, y - 8, x + tw(t, 12) / 2, y + 8);
          };
          put(pts[0], pts[1], s[0], ms); put(pts[pts.length - 1], pts[pts.length - 2], s[2], me);
        }
      }
    });
    body += nen; ks.filter(k => !['sys', 'lane'].includes(nodes[k][0])).forEach(k => body += `<g class="ns" data-k="${k}" data-t="${nodes[k][0]}">${draw(nodes[k])}</g>`);
    const pad = 12, ox = pad - box[0], oy = pad - box[1];
    return frame(box[2] + ox + pad, box[3] + oy + pad, `<g transform="translate(${ox},${oy})">${body}${lab}</g>`, cap);
  };
  /* rows: 'a>b:msg' đồng bộ, 'a>>b:msg' bất đồng bộ, 'a-->b:msg' trả lời, 'a+>b:new' tạo,
     'x b' hủy, 'alt [g]' / 'opt' / 'loop' / 'par' / 'break' ..., 'else [g]', 'end', 'ref chữ' */
  window.S = function (parts, rows, cap, gap) {
    const P = parts.map(p => { const i = p.indexOf('='); return i < 0 ? [p.replace(/\W/g, ''), p] : [p.slice(0, i), p.slice(i + 1)]; });
    gap = gap || 140; const X = {}, HW = {}; let x = 70;
    P.forEach(([k, l], i) => { HW[k] = Math.max(70, tw(l, F) + 16); if (i) x += Math.max(gap, (HW[P[i - 1][0]] + HW[k]) / 2 + 14); X[k] = x; });
    const W = x + 90, born = {}, dead = {}; let y = 58, body = '', fr = '', stack = [];
    const find = k => { if (!(k in X)) throw Error('Thiếu lifeline ' + k); return X[k]; };
    rows.forEach(r => {
      let m;
      if (m = r.match(/^(\w+)(-->|>>|\+>|>)(\w+):(.*)$/)) {
        const a = find(m[1]), b = find(m[3]), t = m[4];
        y += 34;
        if (m[1] === m[3]) {
          body += `<path d="M${a},${y - 8}h34v18h-32" class="canh" marker-end="url(#fil)"/>` + text(a + 40, y, [t], 12, { a: 'start' }); y += 10;
        } else {
          let bx = b; if (m[2] === '+>') { born[m[3]] = y; bx = b + (a < b ? -HW[m[3]] / 2 : HW[m[3]] / 2); }
          body += `<path d="M${a},${y}H${bx}" class="canh${m[2] === '-->' || m[2] === '+>' ? ' dut' : ''}" marker-end="url(#${m[2] === '>' ? 'fil' : 'arr'})"/>`;
          const L = wrap(t, Math.max(Math.abs(a - bx) - 14, 90), 12), cx = (a + bx) / 2, w = Math.max(...L.map(z => tw(z, 12))) + 6;
          if (L.length > 1) { /* đẩy xuống nếu nhãn dài */ }
          body += `<rect x="${cx - w / 2}" y="${y - 4 - L.length * 15}" width="${w}" height="${L.length * 15}" class="nen"/>` + text(cx, y - 5 - L.length * 7.5, L, 12);
          if (m[2] === '+>') y += 12;
        }
      } else if (m = r.match(/^x (\w+)$/)) { y += 22; dead[m[1]] = y; body += `<path d="M${X[m[1]] - 9},${y - 9}l18,18m0,-18l-18,18" class="net dam"/>`; }
      else if (m = r.match(/^else ?(.*)$/)) { y += 18; const s = stack[stack.length - 1]; fr += `<path d="M${s.l},${y}H${W - s.l}" class="canh dut"/>`; body += text(s.l + 8, y + 3, [m[1]], 12, { a: 'start', top: 1, b: 1 }); y += 16; }
      else if (r === 'end') { y += 16; const s = stack.pop(); fr += `<rect x="${s.l}" y="${s.y}" width="${W - 2 * s.l}" height="${y - s.y}" class="manh"/>`; y += 4; }
      else if (m = r.match(/^ref (.*)$/)) { y += 14; body += `<rect x="24" y="${y}" width="${W - 48}" height="36" class="hop"/>` + text(34, y + 3, ['ref'], 12, { a: 'start', top: 1, b: 1 }) + text(W / 2, y + 19, [m[1]], F); y += 40; }
      else if (m = r.match(/^(\S+) ?(.*)$/)) {
        y += 14; const l = 8 + stack.length * 10; stack.push({ y, l }); const w = tw(m[1], 12) + 16;
        body += `<path d="M${l},${y}h${w}v11l-7,7H${l}Z" class="hop"/>` + text(l + 6, y + 3, [m[1]], 12, { a: 'start', top: 1, b: 1 }) + text(l + w + 8, y + 3, [m[2]], 12, { a: 'start', top: 1, b: 1 }); y += 18;
      }
    });
    const H = y + 30; let life = '';
    P.forEach(([k, l]) => {
      const t = born[k] || 28, hw = HW[k];
      life += `<path d="M${X[k]},${t + 14}V${dead[k] || H - 6}" class="doi"/><rect x="${X[k] - hw / 2}" y="${t - 14}" width="${hw}" height="28" class="hop"/>` + text(X[k], t, [l], F, { b: 1 });
    });
    return frame(W, H, life + fr + body, cap);
  };
})();
