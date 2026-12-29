/* app.js: điều hướng, lưu tiến độ, chấm điểm. Mọi dữ liệu lưu trong trình duyệt (localStorage). */
(function () {
const KHOA = 'on-thi-pttkht', NGAY_THI = '2027-01-07';
const $ = (s, g) => (g || document).querySelector(s), $$ = (s, g) => [...(g || document).querySelectorAll(s)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const so = (x, n = 2) => (Math.round(x * 100) / 100).toLocaleString('vi-VN', { maximumFractionDigits: n });
const TEN_CD = { sdlc: 'Quy trình phần mềm', uml: 'UML và hướng đối tượng', yc: 'Yêu cầu, khả thi', uc: 'Use case', ad: 'Biểu đồ hoạt động', cd: 'Biểu đồ lớp, đối tượng', sq: 'Tuần tự, giao tiếp', st: 'Máy trạng thái' };

/* ===== Lưu trữ ===== */
let KHO = { muc: {}, sai: {}, lichSu: [], thi: null, viet: {}, tk: {}, nen: '' }, luuDuoc = true;
try { KHO = Object.assign(KHO, JSON.parse(localStorage.getItem(KHOA) || '{}')); } catch (e) { luuDuoc = false; }
function luu() { try { KHO.luc = Date.now(); localStorage.setItem(KHOA, JSON.stringify(KHO)); luuDuoc = true; } catch (e) { luuDuoc = false; } veLuu(); henDongBo(); }
if (luuDuoc) try { localStorage.setItem(KHOA + '-thu', '1'); localStorage.removeItem(KHOA + '-thu'); } catch (e) { luuDuoc = false; }
function chuLuu() { return !luuDuoc && !ngan ? 'Chưa lưu được trên trình duyệt này' : KHO.luc ? 'Đã tự lưu lúc ' + new Date(KHO.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) + chuMay : 'Tiến độ sẽ tự lưu khi bạn bắt đầu học'; }
function veLuu() { const o = document.getElementById('tt-luu'); if (o) o.textContent = chuLuu(); }
function saoLuu() {
  if (WEB) return taiVe('tien-do-on-thi-' + homNay() + '.json', JSON.stringify({ loai: KHOA, du: KHO }));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ loai: KHOA, du: KHO })], { type: 'application/json' }));
  a.download = 'tien-do-on-thi-' + homNay() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function khoiPhuc(tep) {
  const dong = [['Đóng', '', 1]]; let x;
  try { x = JSON.parse(await tep.text()); } catch (e) {}
  const d = x && x.loai === KHOA && x.du, vat = v => v && typeof v === 'object' && !Array.isArray(v);
  if (!vat(d) || !['muc', 'sai', 'viet', 'tk'].every(k => vat(d[k])) || !Array.isArray(d.lichSu)) return hopThoai('Không đọc được file này', 'Hãy chọn file có tên bắt đầu bằng "tien-do-on-thi". Tiến độ hiện tại vẫn giữ nguyên.', dong);
  hopThoai('Khôi phục tiến độ?', `File có ${Object.keys(d.muc).length} mục tiêu đã xong và ${d.lichSu.length} bài thi thử. Tiến độ đang có trên máy này sẽ được thay bằng tiến độ trong file.`, [['Khôi phục', () => { KHO = Object.assign({ muc: {}, sai: {}, lichSu: [], thi: null, viet: {}, tk: {}, nen: '' }, d); luu(); datNen(); hien(); if (!luuDuoc) hopThoai('Chưa lưu được', 'Trình duyệt đang chặn lưu dữ liệu.', dong); }, 1], ['Giữ như cũ', '']]);
}

/* ===== Bản có link trên claude.ai: tiến độ lưu thêm theo tài khoản người xem, mỗi người một ngăn riêng ===== */
const WEB = !!window.claude; let tep = null, ngan = null, mocMay = 0, henMay = 0, dangMay = false, chuMay = '';
try { mocMay = +localStorage.getItem(KHOA + '-may') || 0; } catch (e) {}
function datMoc(l) { mocMay = l; try { localStorage.setItem(KHOA + '-may', l); } catch (e) {} }
function tron(x) {
  const khoa = b => b.ma + '-' + b.ngay, co = new Set(x.lichSu.map(khoa));
  KHO = Object.assign({}, KHO, x, { muc: Object.assign({}, x.muc, KHO.muc), viet: Object.assign({}, x.viet, KHO.viet), sai: Object.assign({}, KHO.sai, x.sai), tk: Object.assign({}, KHO.tk, x.tk), thi: KHO.thi || x.thi, lichSu: x.lichSu.concat(KHO.lichSu.filter(b => !co.has(khoa(b)))).sort((a, b) => a.ngay - b.ngay) });
  try { localStorage.setItem(KHOA, JSON.stringify(KHO)); } catch (e) {}
  if (!document.body.classList.contains('dang-thi') && !/^(TEXTAREA|INPUT)$/.test((document.activeElement || {}).tagName) && !$('.vua')) { datNen(); datHieu(); hien(); }
}
async function dongBo() {
  if (!ngan || dangMay) return; dangMay = true;
  try {
    const s = await ngan.get(); if (s.metadata && s.metadata.fromCache && !s.exists) throw 0;
    const x = s.exists ? JSON.parse(s.data().du) : null;
    if (x && (x.luc || 0) > mocMay) { const moi = (KHO.luc || 0) > mocMay; tron(x); datMoc(x.luc); if (moi) KHO.luc = Date.now(); }
    if ((KHO.luc || 0) > (x ? x.luc || 0 : 0)) { const l = KHO.luc; await ngan.set({ du: JSON.stringify(KHO), luc: l }); datMoc(l); }
    chuMay = ', đã đồng bộ với tài khoản của bạn';
  } catch (e) { chuMay = ', chưa đồng bộ được với tài khoản'; }
  dangMay = false; veLuu(); if (KHO.luc > mocMay) henDongBo();
}
function henDongBo() { if (ngan && !henMay) henMay = setTimeout(() => { henMay = 0; dongBo(); }, 4000); }
async function noiMay() {
  try {
    window.claude.use('downloads').then(d => { tep = d; if (d) document.documentElement.classList.add('co-tep'); }).catch(() => {});
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]), id = db && user && await user.id();
    if (!id) return; ngan = db.doc('data/users/' + id + '/pttkht'); await dongBo();
    document.addEventListener('visibilitychange', dongBo);
  } catch (e) {}
}
async function taiVe(ten, du) { try { await tep.save({ filename: ten, data: du }); } catch (e) { if (e.code !== 'declined') hopThoai('Chưa tải được file', 'Bạn thử mở trang bằng trình duyệt trên máy tính rồi bấm lại.', [['Đóng', '', 1]]); } }
function inPhieu() {
  if (!WEB) return print();
  const m = $('#trang').cloneNode(true); $$('.khong-in', m).forEach(x => x.remove());
  taiVe('phieu-pttkht.html', `<!DOCTYPE html><html lang="vi" class="tinh" data-theme="light"><head><meta charset="utf-8"><title>Phiếu PTTKHT</title><style>${$('style').textContent}</style></head><body onload="print()"><main>${m.innerHTML}</main></body></html>`);
}

/* ===== Câu hỏi: mọi nguồn đưa về { id, cd, q, pa:[{t,d,gt}], gt, hinh, nhieu } ===== */
const bam = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function layCau(id) {
  const [a, b, c] = id.split('-'), de = DE_CU.find(d => d.id === a);
  if (de) {
    const q = de.tn[b - 1]; if (!q) return null;
    return { id, cd: q[0], q: q[1], pa: q[2].map((t, i) => ({ t, d: q[3].includes('abcdefgh'[i]), gt: q[4][i] })), gt: q[5], hinh: q[6], nhieu: !!q[7] || q[3].length > 1 };
  }
  if (a === 'g') {
    if (!SINH[b]) return null; const x = SINH[b][1](taoNgauNhien(+c));
    const soDung = x.pa.filter(p => p[1]).length;
    return { id, cd: SINH[b][0], q: x.q, pa: taoNgauNhien(+c + 1).tron(x.pa).map(p => ({ t: p[0], d: !!p[1] })), gt: x.gt, hinh: x.hinh, nhieu: soDung > 1 || /^(ad\d|sq1|sq2)$/.test(b) };
  }
  const q = NGAN_HANG[a] && NGAN_HANG[a][b - 1]; if (!q) return null;
  const pa = q[1].map(t => ({ t: t.replace(/^\*/, ''), d: t[0] === '*' })), n = pa.filter(p => p.d).length;
  const dungSai = pa.length === 2;
  return { id, cd: a, q: q[0].replace(/^Chọn nhiều đáp án: (.)/, (m, x) => x.toUpperCase()), pa: dungSai ? pa.sort((x, y) => x.t < y.t ? 1 : -1) : taoNgauNhien(bam(id)).tron(pa), gt: q[2], hinh: q[3], nhieu: n > 1 };
}
const layTL = id => { const [a, b] = id.split('-'); const de = DE_CU.find(d => d.id === a); return de ? de.tl[b] : TL_THU[a.slice(1) - 1][b]; };
const ve = h => !h ? '' : typeof h === 'function' ? h() : h;
const hatGiong = () => Math.floor(Math.random() * 2e9);
function cauTuongTu(cd, tru) {
  const loai = Object.keys(SINH).filter(k => SINH[k][0] === cd);
  if (loai.length && (Math.random() < 0.7 || !NGAN_HANG[cd])) return 'g-' + loai[Math.floor(Math.random() * loai.length)] + '-' + hatGiong();
  const ds = (NGAN_HANG[cd] || []).map((x, i) => cd + '-' + (i + 1)).filter(x => !(tru || []).includes(x));
  return ds.length ? ds[Math.floor(Math.random() * ds.length)] : loai.length ? 'g-' + loai[0] + '-' + hatGiong() : null;
}
const dungHet = (c, chon) => c.pa.every((p, i) => p.d === (chon || []).includes(i));
function ghiSai(id, dung, tuOn) {
  if (dung) { if (KHO.sai[id]) { if (tuOn && ++KHO.sai[id].n >= 2) delete KHO.sai[id]; } }
  else KHO.sai[id] = { n: 0, lan: ((KHO.sai[id] || {}).lan || 0) + 1 };
}

/* ===== Tạo đề ===== */
const QUOTA = { ad: 7, uc: 7, sq: 5, cd: 4, st: 2, sdlc: 1, uml: 1, yc: 1 };
function taoDe(ma) {
  const de = DE_CU.find(d => d.id === ma);
  if (de) return { ma, ten: de.ten, phut: de.phut, ids: de.tn.map((x, i) => `${ma}-${i + 1}`), tl: de.tl.map((x, i) => `${ma}-${i}`) };
  if (/^d\d$/.test(ma)) {
    const k = ma[1] - 1, ids = [];
    for (const cd in NGAN_HANG) NGAN_HANG[cd].forEach((x, i) => { if (i % 6 === k) ids.push(cd + '-' + (i + 1)); });
    return { ma, ten: 'Đề thi thử ' + (k + 1), phut: 75, ids: taoNgauNhien(900 + k).tron(ids), tl: [`t${k + 1}-0`, `t${k + 1}-1`] };
  }
  const r = taoNgauNhien(hatGiong());
  if (ma === 'nn') {
    const ids = []; for (const cd in QUOTA) {
      const loai = r.tron(Object.keys(SINH).filter(k => SINH[k][0] === cd)), nSinh = Math.min(loai.length ? Math.ceil(QUOTA[cd] / 2) : 0, 4);
      for (let i = 0; i < nSinh; i++) ids.push('g-' + loai[i % loai.length] + '-' + hatGiong());
      r.tron(NGAN_HANG[cd].map((x, i) => cd + '-' + (i + 1))).slice(0, QUOTA[cd] - nSinh).forEach(x => ids.push(x));
    }
    const a = r.so(1, 6); let b; do b = r.so(1, 6); while (b === a);
    return { ma, ten: 'Đề ngẫu nhiên', phut: 75, ids: r.tron(ids), tl: [`t${a}-0`, `t${b}-1`] };
  }
  /* đề từ câu sai: tối đa 14 câu sai, mỗi câu kèm một câu tương tự */
  const goc = r.tron(Object.keys(KHO.sai).filter(layCau)).slice(0, 14), ids = [];
  goc.forEach(id => { ids.push(id); const t = cauTuongTu(layCau(id).cd, ids.concat(goc)); if (t) ids.push(t); });
  return { ma: 'sai', ten: 'Đề ôn câu sai', phut: Math.max(5, Math.ceil(ids.length * 1.8)), ids: r.tron(ids), tl: [] };
}
const diemTL = ids => ids.reduce((s, id) => s + layTL(id).barem.reduce((a, b) => a + b[0], 0), 0);
const moiCau = d => (10 - diemTL(d.tl)) / d.ids.length;

/* ===== Vẽ câu hỏi ===== */
function thanCau(c, ten, chon, khoa) {
  const l = c.nhieu ? 'checkbox' : 'radio';
  return `<p class="de-bai">${esc(c.q)}${c.nhieu ? ' <span class="phu">(có thể chọn nhiều đáp án)</span>' : ''}</p>${ve(c.hinh)}
  <div role="group" aria-label="Phương án">${c.pa.map((p, i) => { const ch = (chon || []).includes(i);
    const cl = khoa ? (p.d ? ' la-dung' : ch ? ' la-sai' : '') : '';
    return `<label class="pa${cl}"><input type="${l}" name="${ten}" value="${i}"${ch ? ' checked' : ''}${khoa ? ' disabled' : ''}><b>${'ABCDEFGH'[i]}</b><span>${esc(p.t)}${khoa && (p.d || ch) ? ` <em>${p.d ? (ch ? 'Đúng, bạn đã chọn' : 'Đáp án đúng') : 'Bạn chọn, sai'}</em>` : ''}</span>${khoa && p.gt ? `<span class="gt">${p.gt}</span>` : ''}</label>`; }).join('')}</div>`;
}
const chuDung = c => c.pa.map((p, i) => p.d ? 'ABCDEFGH'[i] : '').filter(Boolean).join(', ');
function hopKQ(c, chon) {
  const d = dungHet(c, chon), bo = !(chon || []).length;
  return `<div class="kq ${d ? 'd' : 's'}">${hinhMeo({ m: d ? 'vui' : 'buon', t: d ? 'len' : '', c: d ? 'muop' : 'xam' })}<b>${d ? 'Đúng rồi' : bo ? 'Đáp án: ' + chuDung(c) : 'Chưa đúng. Đáp án: ' + chuDung(c)}</b>${c.gt}</div>`;
}
/* thẻ câu ở chế độ học: chọn rồi bấm kiểm tra */
function theHoc(id, nhan, tuOn) {
  const c = layCau(id); if (!c) return '';
  return `<article class="cau" data-id="${id}"${tuOn ? ' data-on="1"' : ''}><div class="cau-dau"><b>${nhan}</b><span>${TEN_CD[c.cd]}</span></div><div class="ruot">${thanCau(c, 'h' + id)}</div>
  <div class="hang nutcau"><button class="nut chinh" data-lam="kiem">Kiểm tra</button><button class="nut" data-lam="hien">Xem lời giải</button></div></article>`;
}
function moGiai(art, hoi) {
  const c = layCau(art.dataset.id), chon = $$('input:checked', art).map(x => +x.value);
  if (hoi && !chon.length) { const k = $('.nutcau', art); if (!$('.phu', k)) k.insertAdjacentHTML('beforeend', '<span class="phu">Hãy chọn ít nhất một phương án.</span>'); return; }
  if (hoi) {
    const d = dungHet(c, chon); ghiSai(c.id, d, art.dataset.on); const t = KHO.tk[c.cd] = KHO.tk[c.cd] || { d: 0, t: 0 }; t.t++; if (d) t.d++; luu();
  }
  $('.ruot', art).innerHTML = thanCau(c, 'h' + c.id, chon, true) + hopKQ(c, chon);
  if (hoi) { art.classList.add('vua'); DONG.meoNoi(...(dungHet(c, chon) ? ['vui', 'Đúng rồi, giỏi quá!'] : ['buon', 'Không sao, đọc phần giải thích rồi thử câu tương tự nhé.'])); if (dungHet(c, chon)) { const r = $('.la-dung', art).getBoundingClientRect(); DONG.phao(r.left + Math.min(r.width / 2, 300), r.top, 26); } }
  $('.nutcau', art).innerHTML = `<button class="nut" data-lam="lai">Làm lại câu này</button><button class="nut" data-lam="tuongtu">Cho câu tương tự</button>` +
    (art.dataset.on ? `<span class="phu">${KHO.sai[c.id] ? (KHO.sai[c.id].n ? 'Đúng thêm 1 lần nữa thì câu này rời danh sách.' : 'Cần đúng 2 lần để rời danh sách.') : 'Đã thuộc, câu này rời danh sách.'}</span>` : '');
}
/* bài tự luận có lời giải */
function theTL(id, nhan) {
  const t = layTL(id);
  return `<article class="cau" data-tl="${id}"><div class="cau-dau"><b>${nhan || ''}</b></div><h3 style="margin-top:0">${t.ten}</h3>${t.de}${ve(t.hinh)}
  <textarea data-viet="${id}" aria-label="Bài làm" placeholder="Viết bài làm ở đây trước khi mở lời giải. Phần vẽ thì vẽ ra giấy.">${esc(KHO.viet[id] || '')}</textarea>
  <div class="hang" style="margin-top:10px"><button class="nut chinh" data-lam="giaitl">Xem lời giải</button></div><div class="giai"></div></article>`;
}
function giaiTL(t) {
  return `${t.buoc ? `<h4>Các bước làm</h4><ol>${t.buoc.map(b => `<li>${b}</li>`).join('')}</ol>` : ''}<h4>Bài mẫu</h4>${t.mau}${ve(t.hinhMau)}`;
}
const bangDiem = t => `<h4>Thang điểm để tự chấm</h4><ul>${t.barem.map(b => `<li>${so(b[0])}đ: ${b[1]}</li>`).join('')}</ul>`;

const hinhMeo = o => `<svg class="mkq" viewBox="-34 -66 68 72" aria-hidden="true">${meo(0, 2, o)}</svg>`;
/* ===== Lộ trình vẽ thành biểu đồ hoạt động ===== */
let ngayChon = -1;
const TEN_LOAI = { ly: 'Lý thuyết và vẽ', chua: 'Chữa đề', thi: 'Thi thử' }, dm = d => { const [, m, g] = d.ngay.split('-'); return g + '/' + m; };
const demNgay = d => d.viec.filter(v => KHO.muc[v[0]]).length;
function diemDuong() {
  const hep = innerWidth < 760;
  return hep ? { w: 360, h: 236, hep, p: [...Array(12)].map((_, i) => { const r = Math.floor(i / 4), c = i % 4; return [44 + (r % 2 ? 3 - c : c) * 90, 40 + r * 76]; }) }
    : { w: 1100, h: 146, hep, p: [...Array(12)].map((_, i) => [30 + i * 94.5, 72 + (i === 0 || i === 11 ? 0 : i % 2 ? -26 : 26)]) };
}
function noi(p) { return p.reduce((s, q, i) => { if (!i) return `M${q}`; const a = p[i - 1]; return s + (Math.abs(a[0] - q[0]) < 2 ? `L${q}` : `C${(a[0] + q[0]) / 2},${a[1]} ${(a[0] + q[0]) / 2},${q[1]} ${q}`); }, ''); }
function moc() { const nay = homNay(); return LO_TRINH.reduce((k, d, i) => d.ngay <= nay ? i + 1 : k, 0) + (nay >= NGAY_THI ? 1 : 0); }
function veDuong() {
  const { w, h, p, hep } = diemDuong(), k = moc(), W = hep ? 70 : 66, H = hep ? 44 : 42, nay = homNay();
  return `<svg viewBox="0 -34 ${w} ${h + 34}" aria-hidden="true"><path class="d0" d="${noi(p)}"/>${k ? `<path class="d1" d="${noi(p.slice(0, k + 1))}"/>` : ''}
  <circle cx="${p[0][0]}" cy="${p[0][1]}" r="13" class="dau-d"/><circle cx="${p[11][0]}" cy="${p[11][1]}" r="18" class="cuoi-v"/><circle cx="${p[11][0]}" cy="${p[11][1]}" r="10" class="dau-d"/><text x="${p[11][0]}" y="${p[11][1] + 38}" font-size="14">Thi 07/01</text>
  ${LO_TRINH.map((d, i) => { const [x, y] = p[i + 1], la = d.ngay === nay; return `<g class="n${la ? ' nay' : ''}${demNgay(d) === d.viec.length ? ' xong' : ''}${i === ngayChon ? ' chon' : ''}" data-chon="${i}">${la ? `<rect class="song" style="fill:none" x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="13"/>` : ''}<g><rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="13"/><text x="${x}" y="${y + 6}" font-size="17">${dm(d)}</text></g></g>`; }).join('')}${k && k < 11 ? `<g class="chay-d" transform="translate(${p[k][0]} ${p[k][1] - H / 2 + 1})">${meo(0, 0, { s: .56, m: 'vui' })}</g>` : ''}</svg>`;
}
function mauDuong() {
  const [, , pt] = tienDo(), v = $('.v1'); if (!v) return;
  requestAnimationFrame(() => requestAnimationFrame(() => { v.style.strokeDashoffset = 327 * (1 - pt / 100) || (pt ? 0 : 340); if (!pt) v.style.opacity = 0; }));
  if (!DONG.bat()) return;
  const con = $('.so-lon'); if (con) DONG.dem(con, 0, +con.textContent, x => Math.round(x)); DONG.dem($('#pt'), 0, pt, x => Math.round(x) + '%');
  $$('.duong .n').forEach((g, i) => g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 100 + i * 60, fill: 'backwards' }));
  const d = $('.d1'); if (!d) return; const l = d.getTotalLength(), T = 500 + l * 1.6;
  d.animate([{ strokeDasharray: `0 ${l}` }, { strokeDasharray: `${l} 0` }], { duration: T, delay: 250, easing: 'ease-in-out', fill: 'backwards' });
  const c = $('.chay-d'); if (!c) return; const nang = innerWidth < 760 ? 21 : 20;
  const t0 = performance.now() + 250; (function di(t) { const k = Math.min(1, Math.max(0, (t - t0) / T)), q = d.getPointAtLength(l * (k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2)); if (!c.isConnected) return; c.setAttribute('transform', `translate(${q.x} ${q.y - nang - (k < 1 ? Math.abs(Math.sin(k * 14)) * 7 : 0)})`); if (k < 1) requestAnimationFrame(di); })(t0);
}
function nutTiep() {
  for (const d of LO_TRINH) for (const v of d.viec) if (!KHO.muc[v[0]]) return `<${v[2] ? `a class="nut nang" href="#/${v[2]}"` : `button class="nut nang" data-chon="${LO_TRINH.indexOf(d)}"`}>Học tiếp ngày ${dm(d)}</${v[2] ? 'a' : 'button'}>`;
  return '<b>Bạn đã xong toàn bộ lộ trình.</b>';
}
function dsNgay() { return LO_TRINH.map((d, i) => `<button type="button" data-chon="${i}"${i === ngayChon ? ' class="dang" aria-current="true"' : ''}><b>${dm(d)}</b><span>${d.ten}</span><small>${demNgay(d)}/${d.viec.length}</small></button>`).join(''); }
function ctNgay() {
  const d = LO_TRINH[ngayChon], T = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][new Date(d.ngay + 'T00:00').getDay()];
  return `<div class="hang"><span class="loai ${d.loai}">${TEN_LOAI[d.loai]}</span><span class="phu">${T}, ${dm(d)}</span></div><div><h2>${d.ten}</h2><p class="phu">${d.moTa}</p></div>${d.viec.map((v, i) => `<div class="viec${KHO.muc[v[0]] ? ' xong' : ''}" style="--i:${i + 1}"><input type="checkbox" id="v-${v[0]}" data-viec="${v[0]}"${KHO.muc[v[0]] ? ' checked' : ''}><label for="v-${v[0]}"><span>${v[1]}</span></label>${v[2] ? `<a href="#/${v[2]}">${v[3]}</a>` : ''}</div>`).join('')}`;
}
function chonNgay(i) {
  ngayChon = i; $('.ds-ngay').innerHTML = dsNgay(); const c = $('#ct'); c.innerHTML = ctNgay(); c.classList.remove('doi-ngay'); void c.offsetWidth; c.classList.add('doi-ngay');
  $$('.duong .n').forEach((g, k) => g.classList.toggle('chon', k === i)); if (c.getBoundingClientRect().top > innerHeight * .75 || c.getBoundingClientRect().top < 0) c.scrollIntoView({ behavior: DONG.bat() ? 'smooth' : 'auto', block: 'start' });
}
function capNhatLo(o) {
  const [x, n, pt] = tienDo(), d = LO_TRINH[ngayChon], du = demNgay(d) === d.viec.length; o.closest('.viec').classList.toggle('xong', o.checked);
  DONG.dem($('#pt'), parseInt($('#pt').textContent) || 0, pt, v => Math.round(v) + '%'); $('#xn').textContent = `${x}/${n} việc`; $('.v1').style.opacity = pt ? 1 : 0; $('.v1').style.strokeDashoffset = 327 * (1 - pt / 100);
  $('.ds-ngay').innerHTML = dsNgay(); $('#tiep').innerHTML = nutTiep(); $$('.duong .n')[ngayChon].classList.toggle('xong', du);
  const r = o.getBoundingClientRect(); if (o.checked) { DONG.phao(r.left + 12, r.top, du ? 150 : 16); DONG.meoNoi('vui', du ? 'Xong cả ngày rồi, đi ngủ thôi!' : 'Xong thêm một việc!'); }
}

/* ===== Các trang ===== */
const homNay = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const tienDo = () => { const v = LO_TRINH.flatMap(n => n.viec), x = v.filter(a => KHO.muc[a[0]]).length; return [x, v.length, Math.round(x / v.length * 100)]; };
const dang = () => KHO.thi ? `<div class="o hang"><span style="flex:1">Bạn đang làm dở <b>${esc(KHO.thi.ten)}</b>, còn ${Math.ceil(KHO.thi.con / 60)} phút.</span><a class="nut chinh" href="#/thi/lam">Làm tiếp</a></div>` : '';
const TRANG = {
  ''() {
    const nay = homNay(), con = Math.round((new Date(NGAY_THI + 'T00:00') - new Date(nay + 'T00:00')) / 864e5), [x, n, pt] = tienDo();
    const i0 = LO_TRINH.findIndex(d => d.ngay === nay); if (ngayChon < 0) ngayChon = Math.max(0, i0);
    const ts = [['uc', 3.75], ['ad', 3.75], ['sq', 1.5], ['cd', .75], ['sdlc', .25]];
    return `<section class="mo-dau"><div class="md-tren"><div><h1>${con > 0 ? `<span class="so-lon">${con}</span> ngày nữa thi` : con === 0 ? 'Hôm nay thi, chúc bạn làm bài tốt' : 'Đã qua ngày thi'}</h1>
    <p class="md-hom">${i0 >= 0 ? `Hôm nay: <b>${LO_TRINH[i0].ten}</b>` : 'Phân tích và Thiết kế Hệ thống, thi ngày 07/01/2027'}</p><div id="tiep">${nutTiep()}</div></div>
    <div class="vong" role="img" aria-label="Tiến độ học"><svg class="meo-to" viewBox="-36 -70 72 74" aria-hidden="true">${meo(0, 0, { m: pt ? 'mo' : 'ngu', c: 'muop' })}</svg><svg class="vg" viewBox="0 0 120 120"><circle class="v0" cx="60" cy="60" r="52"/><circle class="v1" cx="60" cy="60" r="52" stroke-dashoffset="327"/></svg><div><b id="pt">${pt}%</b><span id="xn">${x}/${n} việc</span></div></div></div>
    <div class="duong">${veDuong()}</div></section>
    ${dang()}
    <div class="lo"><div class="ds-ngay" aria-label="Các ngày">${dsNgay()}</div><section class="o ngay-ct" id="ct">${ctNgay()}</section></div>
    <div class="hang" style="margin:18px 0"><span class="phu" id="tt-luu" style="flex:1 1 220px">${chuLuu()}</span><button class="nut can-tep" data-lam="saoluu">Sao lưu ra file</button><button class="nut" data-lam="khoiphuc">Khôi phục từ file</button><input type="file" id="tep" accept=".json,application/json" hidden></div>
    <div class="duoi"><section class="o"><h2>Điểm nằm ở đâu</h2><p class="phu">Tính từ đề cuối kỳ số 1. Đề năm nay có thể khác.</p>
    ${ts.map(([k, d]) => `<div class="ts"><span>${TEN_CD[k]}</span><span><i style="width:${d / 3.75 * 100}%"></i></span><b>${so(d)}đ</b></div>`).join('')}</section>
    <section class="o"><h2>Cách học để nhớ mà viết được</h2><ol><li>Đọc cả chương một lượt để hiểu.</li><li>Gấp trang lại, tự viết hoặc vẽ ra từ trí nhớ.</li><li>Mở danh sách ý để so, chỉ học lại ý còn thiếu.</li><li>Hôm sau viết lại lần nữa rồi mới sang chương mới.</li></ol></section></div>`;
  },
  'kien-thuc'(id) {
    if (!id) return `<h1>Kho kiến thức</h1><p class="phu">12 chương soạn từ slide của môn. Hai thẻ lớn là hai chương nặng điểm nhất.</p><div class="luoi-ch">${CHUONG.map((c, i) => { const t = c.cd && KHO.tk[c.cd];
      return `<a class="ch${/^(uc|ad)$/.test(c.id) ? ' to' : ''}" style="--i:${i}" href="#/kien-thuc/${c.id}"><div class="ch-h">${biaChuong(c.id)}</div><div class="ch-t"><b>${c.ten}</b><span>Mức quan trọng: ${c.muc.charAt(0).toLowerCase() + c.muc.slice(1)}${t ? `. Luyện đúng ${t.d}/${t.t}` : ''}</span></div></a>`; }).join('')}</div>`;
    const i = CHUONG.findIndex(c => c.id === id), c = CHUONG[i]; if (!c) return TRANG['kien-thuc']();
    const cau = c.cd ? NGAN_HANG[c.cd].map((x, j) => c.cd + '-' + (j + 1)) : [];
    const chon = taoNgauNhien(hatGiong()).tron(cau).slice(0, 5); Object.keys(SINH).filter(k => SINH[k][0] === c.cd).slice(0, 3).forEach(k => chon.push('g-' + k + '-' + hatGiong()));
    return `<div class="hai"><aside class="ben" aria-label="Các chương">${CHUONG.map(x => `<a href="#/kien-thuc/${x.id}"${x === c ? ' class="dang" aria-current="page"' : ''}>${x.ten}</a>`).join('')}</aside><div class="bai">
    <h1>${c.ten}</h1><p class="phu">Nguồn: ${c.nguon}. Mức quan trọng: ${c.muc}.</p>${baiCoTranh(c).replace('</p></div>', '</p></div><h2>Mindmap của chương</h2>' + MINDMAP.html(c.id))}
    <section class="nhanh"><h2>Tóm tắt nhanh và quy tắc nhớ</h2><ul>${c.nhanh.map(x => `<li>${x}</li>`).join('')}</ul></section>
    ${c.viet.length ? `<h2>Tự viết lại từ trí nhớ</h2><p class="phu">Đừng kéo lên xem lại. Viết những gì còn nhớ, sau đó so với danh sách ý.</p>${c.viet.map((v, j) => `<article class="cau" data-vietlai="${c.id}-${j}"><p class="de-bai">${v.q}</p><textarea data-viet="v-${c.id}-${j}" aria-label="Bài viết từ trí nhớ">${esc(KHO.viet[`v-${c.id}-${j}`] || '')}</textarea><div class="hang" style="margin-top:10px"><button class="nut chinh" data-lam="sovoi">So với danh sách ý</button><button class="nut" data-lam="xoaviet">Xóa, viết lại lần nữa</button></div><div class="giai"></div></article>`).join('')}` : ''}
    ${chon.length ? `<h2 style="margin-top:32px">Luyện nhanh</h2><p class="phu">Mỗi lần mở trang là một bộ câu khác.</p><div id="luyen">${chon.map((x, j) => theHoc(x, 'Câu ' + (j + 1))).join('')}</div><button class="nut" data-lam="them" data-cd="${c.cd}">Thêm một câu nữa</button>` : ''}
    <div class="hang" style="margin-top:32px;justify-content:space-between">${i ? `<a class="nut" href="#/kien-thuc/${CHUONG[i - 1].id}">Chương trước</a>` : '<span></span>'}${CHUONG[i + 1] ? `<a class="nut" href="#/kien-thuc/${CHUONG[i + 1].id}">Chương sau</a>` : ''}</div></div></div>`;
  },
  mindmap(id) {
    const c = CHUONG.find(x => x.id === id);
    return `<h1>${c ? c.ten : 'Mindmap cả môn'}</h1><p class="phu">${c ? 'Bấm vào một nhánh để gập hoặc mở nhánh đó.' : 'Bấm vào tên chương để mở mindmap của chương đó.'}</p><div class="mm-ds"><a href="#/mindmap"${c ? '' : ' class="dang" aria-current="page"'}>Cả môn</a>${CHUONG.map(x => `<a href="#/mindmap/${x.id}"${x === c ? ' class="dang" aria-current="page"' : ''}>${x.ten.replace(/^Bổ sung: .*/, 'Bổ sung')}</a>`).join('')}</div>${MINDMAP.html(c && c.id)}${c ? `<a class="nut chinh" href="#/kien-thuc/${c.id}">Đọc chương này</a>` : ''}`;
  },
  'chua-de'(id) {
    const de = DE_CU.find(d => d.id === id);
    if (!de) return `<div class="hep"><h1>Chữa đề đã có</h1><p class="phu">Các đề gốc không kèm đáp án. Lời giải ở đây là bài giải dựa trên slide, không phải đáp án chính thức của trường.</p>${DE_CU.map(d => `<div class="o"><h2>${d.ten}</h2><p>${d.mo}</p><div class="hang"><a class="nut chinh" href="#/chua-de/${d.id}">Mở lời giải chi tiết</a>${d.phut ? `<button class="nut" data-lam="batdau" data-de="${d.id}">Làm như thi thật (${d.phut} phút)</button>` : ''}</div></div>`).join('')}</div>`;
    return `<div class="hep"><p><a href="#/chua-de">Tất cả các đề</a></p><h1>${de.ten}</h1><p class="phu">${de.mo}</p>
    ${de.tn.length ? `<h2>Trắc nghiệm</h2><div class="hang"><button class="nut" data-lam="hienhet">Hiện tất cả lời giải</button></div>${de.tn.map((x, i) => theHoc(`${de.id}-${i + 1}`, 'Câu ' + (i + 1))).join('')}` : ''}
    <h2 style="margin-top:32px">Tự luận</h2>${de.tl.map((x, i) => theTL(`${de.id}-${i}`)).join('')}</div>`;
  },
  thi(a, b) {
    if (a === 'lam') return KHO.thi ? phongThi() : TRANG.thi();
    if (a === 'kq' && KHO.lichSu[b]) return ketQua(+b);
    const tot = ma => { const d = KHO.lichSu.filter(x => x.ma === ma).map(x => tongDiem(x).tong); return d.length ? `Đã làm ${d.length} lần, cao nhất ${so(Math.max(...d))}` : 'Chưa làm'; };
    const the = (ma, so1, ten, ct, i) => `<article class="de" style="--i:${i}"><div class="de-dau">${so1 ? `<span class="sd-so" aria-hidden="true">${so1}</span>` : ''}${hinhMeo({ c: ['muop', 'mun', 'bong', 'xam'][i % 4], m: tot(ma) === 'Chưa làm' ? 'mo' : 'vui', t: 'len' })}</div><h2>${ten}</h2><p class="phu nho">${ct}</p><span class="nho"><b>${tot(ma)}</b></span><button class="nut chinh" data-lam="batdau" data-de="${ma}">Bắt đầu</button></article>`;
    return `<h1>Thi thử</h1><p class="phu" style="max-width:70ch">Mỗi đề gồm 28 câu trắc nghiệm (7 điểm) và 2 câu tự luận (3 điểm), làm trong 75 phút. Câu nhiều đáp án phải chọn đủ và đúng mới có điểm, đây là cách chấm mình giả định.</p>${dang()}
    <div class="luoi-de">${[1, 2, 3, 4, 5, 6].map(k => the('d' + k, k, 'Đề thi thử ' + k, 'Tự luận: ' + TL_THU[k - 1].map(t => t.ten.split('. ').pop().replace(/^.*?biểu đồ /i, '')).join('; '), k)).join('')}
    <article class="de nn" style="--i:7"><div><h2>Đề ngẫu nhiên</h2><p class="phu">Mỗi lần bấm là một đề khác, khoảng nửa số câu được sinh mới. ${tot('nn')}.</p></div><button class="nut nang" data-lam="batdau" data-de="nn">Tạo đề và làm ngay</button></article></div>
    <h2>Đề đã có từ trước</h2><div class="luoi-de">${DE_CU.filter(d => d.phut).map((d, i) => the(d.id, '', d.ten, d.phut + ' phút', i + 8)).join('')}</div>
    <div class="o"><h2>Lịch sử làm bài</h2>${KHO.lichSu.length ? KHO.lichSu.map((x, i) => `<div class="muc"><b>${esc(x.ten)}: ${so(tongDiem(x).tong)} điểm</b><a class="nut" href="#/thi/kq/${i}">Xem lại</a><span class="phu nho">${new Date(x.ngay).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}</span></div>`).reverse().join('') : '<p class="phu">Chưa có bài nào. Sau khi nộp, bài làm và điểm sẽ nằm ở đây.</p>'}</div>`;
  },
  sai() {
    const ds = Object.keys(KHO.sai).filter(layCau);
    if (!ds.length) return `<div class="hep"><h1>Ôn lại câu đã sai</h1><div class="o">${hinhMeo({ m: 'ngu', c: 'bong' })}<p>Chưa có câu sai nào. Câu bạn làm sai khi luyện hoặc khi thi thử sẽ tự vào đây.</p><a class="nut chinh" href="#/thi">Làm một đề thi thử</a></div></div>`;
    const nhom = {}; ds.forEach(id => { const c = layCau(id).cd; (nhom[c] = nhom[c] || []).push(id); });
    const cds = Object.keys(nhom).sort((a, b) => nhom[b].length - nhom[a].length);
    return `<div class="hep"><h1>Ôn lại câu đã sai</h1><p class="phu">Đang có ${ds.length} câu. Trả lời đúng một câu 2 lần ở trang này thì câu đó rời danh sách.</p>
    <div class="o"><h2>Tạo đề mới từ câu sai</h2><p>Đề gồm tối đa 14 câu sai, mỗi câu kèm một câu mới cùng chủ đề.</p><button class="nut chinh" data-lam="batdau" data-de="sai">Tạo đề và làm ngay</button></div>
    ${cds.map(k => `<h2 style="margin-top:28px">${TEN_CD[k]} (${nhom[k].length} câu)</h2><p><a href="#/kien-thuc/${CHUONG.find(c => c.cd === k).id}">Đọc lại chương này</a></p>${nhom[k].map(id => theHoc(id, `Đã sai ${KHO.sai[id].lan} lần`, 1)).join('')}`).join('')}</div>`;
  },
  phieu() {
    const KH = G({ a: ['init', 30, 30], b: ['final', 130, 30], c: ['flow', 230, 30], d: ['dec', 335, 30], e: ['bar', 440, 30, '', 6, 44], f: ['time', 545, 28, ''], g: ['send', 660, 30, 'gửi', 80], h: ['recv', 785, 30, 'nhận', 80], a1: ['txt', 30, 66, 'Bắt đầu'], b1: ['txt', 130, 66, 'Dừng tất cả'], c1: ['txt', 230, 66, 'Dừng 1 luồng'], d1: ['txt', 335, 66, 'Rẽ, gộp'], e1: ['txt', 440, 66, 'Fork, join'], f1: ['txt', 545, 66, 'Chờ giờ'], g1: ['txt', 660, 66, 'Gửi tín hiệu'], h1: ['txt', 785, 66, 'Nhận tín hiệu'] }, [], 'Ký hiệu biểu đồ hoạt động');
    const QH = G({ a: ['cls', 40, 25, 'Con', 60], b: ['cls', 190, 25, 'Cha', 60], c: ['cls', 300, 25, 'Tổng thể', 80], d: ['cls', 470, 25, 'Bộ phận', 80], e: ['cls', 590, 25, 'Tổng thể', 80], f: ['cls', 760, 25, 'Bộ phận', 80], a1: ['txt', 115, 62, 'Thừa kế'], c1: ['txt', 385, 62, 'Hợp thành, chết cùng'], e1: ['txt', 675, 62, 'Kết tập, sống riêng'] }, ['a^b', 'c*-d', 'e%-f'], 'Quan hệ giữa các lớp');
    return `<h1>Phiếu mang đi thi</h1><div class="khong-in"><p class="phu">Đề cuối kỳ số 1 ghi được dùng tài liệu giấy. Hãy hỏi lại giảng viên xem năm nay còn áp dụng không trước khi mang vào phòng thi.</p><button class="nut chinh can-tep" data-lam="in">${WEB ? 'Tải phiếu để in' : 'In phiếu'}</button></div>${KH}${QH}
    <div class="phieu"><section><h3>Khung trả lời câu tự luận use case</h3><ul><li>Biểu đồ use case của hệ thống X, mô tả các chức năng X cung cấp cho người dùng.</li><li>Tác nhân gồm: ... Use case gồm: ...</li><li>Tác nhân A thực hiện use case 1, 2.</li><li>Use case P include Q: mỗi lần P đều có Q. Use case R extend P: chỉ khi [điều kiện].</li><li>B kế thừa A nên B làm được mọi việc của A, thêm ...</li><li>Tóm lại: ai làm được gì, viết thành câu.</li></ul></section>
    <section><h3>Khung trả lời câu tự luận hoạt động</h3><ul><li>Biểu đồ mô tả quy trình X. Bắt đầu ở ..., có mấy điểm kết thúc, ở đâu.</li><li>Trường hợp (a): kể từng bước, ghi guard ở mỗi chỗ rẽ.</li><li>Gặp fork: nói rõ chạy song song. Gặp join: nói rõ chờ cả hai.</li><li>Trường hợp (b): kể tới chỗ rẽ khác, nêu việc không được làm.</li><li>Sửa biểu đồ: thêm hành động gì, sau nút nào, trước nút nào, vì sao mọi nhánh đều đi qua.</li></ul></section>
    ${CHUONG.map(c => `<section><h3>${c.ten}</h3><ul>${c.nhanh.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`;
  }
};

/* ===== Phòng thi ===== */
let dongHo = null;
function phongThi() {
  const t = KHO.thi, n = t.ids.length;
  return `<div class="thi-dau"><b style="flex:1 1 200px">${esc(t.ten)}</b><span class="gio" id="gio" role="timer"></span><span class="phu" id="dalam"></span><button class="nut" data-lam="roi">Tạm nghỉ</button><button class="nut nang" data-lam="nop">Nộp bài</button><span id="tg"></span></div>
  <div class="phong"><div>${t.ids.map((id, i) => { const c = layCau(id); return `<article class="cau" id="c${i}" data-thi="${i}"><div class="cau-dau"><b>Câu ${i + 1}</b><span>${so(moiCau(t))} điểm</span><label style="margin-left:auto"><input type="checkbox" data-xem="${i}"${t.co[i] ? ' checked' : ''}> Xem lại sau</label></div>${thanCau(c, 't' + i, t.tra[i])}</article>`; }).join('')}
  ${t.tl.map((id, j) => { const x = layTL(id); return `<article class="cau" id="c${n + j}"><h3 style="margin-top:0">${x.ten}</h3>${x.de}${ve(x.hinh)}<textarea data-thitl="${j}" aria-label="Bài làm tự luận" placeholder="Viết bài làm. Phần vẽ thì vẽ ra giấy và mô tả nút, cạnh ở đây.">${esc(t.viet[j] || '')}</textarea></article>`; }).join('')}
  <button class="nut chinh" data-lam="nop">Nộp bài</button></div>
  <aside class="o-so" aria-label="Danh sách câu"><div class="luoi">${[...Array(n + t.tl.length)].map((x, i) => `<button data-toi="${i}">${i < n ? i + 1 : 'TL' + (i - n + 1)}</button>`).join('')}</div><p class="phu nho">Ô đậm: đã trả lời. Gạch dưới: xem lại sau.</p></aside></div>`;
}
const daTra = (t, i) => i < t.ids.length ? (t.tra[i] || []).length > 0 : !!(t.viet[i - t.ids.length] || '').trim();
function veGio() {
  const t = KHO.thi, g = $('#gio'); if (!g || !t) return; const s = Math.max(0, Math.ceil(t.con));
  g.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; g.classList.toggle('gap', s <= 300); $('#tg').style.transform = `scaleX(${t.con / (t.phut * 60)})`;
}
function veO() {
  const t = KHO.thi; let k = 0; const o = $$('[data-toi]');
  o.forEach((b, i) => { const d = daTra(t, i); if (d) k++; b.classList.toggle('co', d); b.classList.toggle('xem', !!t.co[i]); b.setAttribute('aria-label', `${b.textContent}, ${d ? 'đã' : 'chưa'} trả lời`); });
  $('#dalam').textContent = `Đã làm ${k}/${o.length}`;
}
function chayGio() {
  clearInterval(dongHo); let moc = Date.now(), dem = 0; veGio(); veO();
  dongHo = setInterval(() => {
    const t = KHO.thi; if (!t) return clearInterval(dongHo);
    const n = Date.now(); t.con -= (n - moc) / 1000; moc = n; veGio(); if (++dem % 5 === 0) luu();
    if (t.con <= 0) { nopBai(); hopThoai('Hết giờ', 'Bài đã được nộp tự động.', [['Xem kết quả', '', 1]]); }
  }, 1000);
}
function goiY(t, viet) { return t.barem.map(b => viet.trim() && b[2].split('&').every(g => g.split('|').some(w => new RegExp(w, 'i').test(viet.normalize('NFC')))) ? 1 : 0); }
function nopBai() {
  const t = KHO.thi; clearInterval(dongHo); if (!t) return;
  t.ids.forEach((id, i) => { const c = layCau(id), d = dungHet(c, t.tra[i]); ghiSai(id, d, 0); const k = KHO.tk[c.cd] = KHO.tk[c.cd] || { d: 0, t: 0 }; k.t++; if (d) k.d++; });
  KHO.lichSu.push({ ma: t.ma, ten: t.ten, ngay: Date.now(), ids: t.ids, tl: t.tl, tra: t.tra, viet: t.viet, dung: Math.round(t.phut * 60 - Math.max(0, t.con)), cham: t.tl.map((id, j) => goiY(layTL(id), t.viet[j] || '')) });
  if (KHO.lichSu.length > 60) KHO.lichSu.shift();
  KHO.thi = null; luu(); location.hash = '#/thi/kq/' + (KHO.lichSu.length - 1);
}
function tongDiem(x) {
  const m = moiCau(x), dung = x.ids.filter((id, i) => dungHet(layCau(id), x.tra[i])).length;
  const tl = x.tl.map((id, j) => layTL(id).barem.reduce((s, b, k) => s + b[0] * x.cham[j][k], 0));
  return { dung, tn: dung * m, tl, tong: dung * m + tl.reduce((a, b) => a + b, 0) };
}
function bangKQ(x) {
  const d = tongDiem(x);
  return `<div class="hang" style="gap:10px 36px"><div class="diem"><span id="sodiem">${so(d.tong)}</span><span class="phu" style="font-size:1.4rem;letter-spacing:0"> / 10</span></div><div>Trắc nghiệm: đúng <b>${d.dung}/${x.ids.length}</b> câu, ${so(d.tn)} điểm${d.tl.length ? `<br>Tự luận (tự chấm): ${d.tl.map(so1 => so(so1)).join(' + ')} trên ${so(diemTL(x.tl))} điểm` : ''}<br>Thời gian làm: ${Math.round(x.dung / 60)} phút</div>${hinhMeo({ m: d.tong >= 5 ? 'vui' : 'mo', t: d.tong >= 8 ? 'len' : '', a: 'nhun' })}</div>`;
}
function ketQua(i) {
  const x = KHO.lichSu[i], nhom = {};
  x.ids.forEach((id, k) => { const c = layCau(id), g = nhom[c.cd] = nhom[c.cd] || [0, 0]; g[1]++; if (dungHet(c, x.tra[k])) g[0]++; });
  const yeu = Object.keys(nhom).sort((a, b) => nhom[a][0] / nhom[a][1] - nhom[b][0] / nhom[b][1]);
  return `<div class="hep" data-kq="${i}"><p><a href="#/thi">Về trang thi thử</a></p><h1>Kết quả: ${esc(x.ten)}</h1><div class="kq-dau" id="tongkq">${bangKQ(x)}</div>
  <div class="o"><h2>Theo chủ đề</h2>${yeu.map(k => `<div class="ts"><a href="#/kien-thuc/${CHUONG.find(c => c.cd === k).id}">${TEN_CD[k]}</a><span><i style="width:${nhom[k][0] / nhom[k][1] * 100}%"></i></span><b>${nhom[k][0]}/${nhom[k][1]}</b></div>`).join('')}</div>
  <div class="hang"><button class="nut" data-lam="batdau" data-de="${x.ma}">${/^(nn|sai)$/.test(x.ma) ? 'Tạo đề khác' : 'Làm lại đề này'}</button><a class="nut" href="#/sai">Ôn câu sai</a><label class="hang"><input type="checkbox" id="chisai"> Chỉ hiện câu sai</label></div>
  ${x.tl.length ? `<h2 style="margin-top:32px">Tự luận: tự chấm theo thang điểm</h2><p class="phu">Điểm có sẵn chỉ là gợi ý do máy dò từ khóa, máy không hiểu bài viết hay hình vẽ của bạn. Hãy so với bài mẫu rồi chỉnh lại từng dòng.</p>` : ''}
  ${x.tl.map((id, j) => { const t = layTL(id); return `<article class="cau"><h3 style="margin-top:0">${t.ten}</h3><details><summary>Xem lại đề bài</summary>${t.de}${ve(t.hinh)}</details><h4>Bài của bạn</h4><div class="chu-viet">${esc(x.viet[j] || '') || '<span class="phu">Bạn không gõ bài làm.</span>'}</div>${giaiTL(t)}<h4>Chấm điểm</h4>${t.barem.map((b, k) => `<div class="barem"><label for="b${j}-${k}">${b[1]}</label><select id="b${j}-${k}" data-cham="${j},${k}">${[0, .5, 1].map(v => `<option value="${v}"${x.cham[j][k] === v ? ' selected' : ''}>${so(b[0] * v, 2)} / ${so(b[0])}</option>`).join('')}</select></div>`).join('')}</article>`; }).join('')}
  <h2 style="margin-top:32px">Trắc nghiệm: giải thích từng câu</h2>
  ${x.ids.map((id, k) => { const c = layCau(id), d = dungHet(c, x.tra[k]); return `<article class="cau" data-dung="${d ? 1 : 0}"><div class="cau-dau"><b>Câu ${k + 1}</b><span>${TEN_CD[c.cd]}</span>${(x.tra[k] || []).length ? '' : '<span>Bỏ trống</span>'}</div>${thanCau(c, 'k' + k, x.tra[k], true)}${hopKQ(c, x.tra[k])}</article>`; }).join('')}</div>`;
}

/* ===== Hộp thoại, sự kiện ===== */
let sauHop = {};
function hopThoai(tieuDe, chu, nut) {
  const h = $('#hop'); sauHop = {}; h.innerHTML = `<h2>${tieuDe}</h2><p>${chu}</p><div class="hang">${nut.map((n, i) => { sauHop[i] = n[1]; return `<button class="nut${n[2] ? ' chinh' : ''}" data-hop="${i}">${n[0]}</button>`; }).join('')}</div>`;
  if (!h.open) h.showModal();
}
function batDau(ma) {
  const di = () => { const d = taoDe(ma); if (!d.ids.length) return; KHO.thi = Object.assign(d, { con: d.phut * 60, tra: {}, viet: {}, co: {} }); luu(); if (location.hash === '#/thi/lam') hien(); else location.hash = '#/thi/lam'; };
  if (KHO.thi) hopThoai('Bỏ bài đang làm dở?', `Bạn chưa nộp ${esc(KHO.thi.ten)}. Bắt đầu đề mới sẽ xóa bài đó.`, [['Làm tiếp bài cũ', () => { location.hash = '#/thi/lam'; }, 1], ['Bỏ bài cũ, làm đề mới', di]]);
  else di();
}
const LAM = {
  kiem: b => moGiai(b.closest('.cau'), true), hien: b => moGiai(b.closest('.cau')),
  lai(b) { const a = b.closest('.cau'), n = $('.cau-dau b', a).textContent, o = document.createElement('div'); o.innerHTML = theHoc(a.dataset.id, n, a.dataset.on); a.replaceWith(o.firstElementChild); },
  tuongtu(b) { const a = b.closest('.cau'), id = cauTuongTu(layCau(a.dataset.id).cd, [a.dataset.id]); if (!id) return; a.insertAdjacentHTML('afterend', theHoc(id, 'Câu tương tự')); a.nextElementSibling.scrollIntoView({ block: 'center' }); },
  them(b) { const id = cauTuongTu(b.dataset.cd, $$('#luyen .cau').map(x => x.dataset.id)); if (id) $('#luyen').insertAdjacentHTML('beforeend', theHoc(id, 'Câu ' + ($$('#luyen .cau').length + 1))); },
  hienhet() { $$('.cau[data-id]').forEach(a => { if ($('[data-lam=hien]', a)) moGiai(a); }); },
  giaitl(b) { const a = b.closest('.cau'), t = layTL(a.dataset.tl), g = $('.giai', a); if (g.innerHTML) { g.innerHTML = ''; b.textContent = 'Xem lời giải'; } else { g.innerHTML = giaiTL(t) + bangDiem(t); b.textContent = 'Ẩn lời giải'; } },
  sovoi(b) { const a = b.closest('.cau'), [c, j] = a.dataset.vietlai.split('-'), v = CHUONG.find(x => x.id === c).viet[j]; $('.giai', a).innerHTML = `<h4>Bài của bạn đã có những ý nào? Tự đánh dấu.</h4>${v.y.map((y, i) => `<div class="y"><input type="checkbox" id="y${c}${j}${i}"><label for="y${c}${j}${i}">${y}</label></div>`).join('')}<p class="phu">Ý nào chưa đánh dấu là ý cần học lại. Đọc bài mẫu, rồi xóa và viết lại từ đầu.</p><h4>Bài mẫu</h4><p>${v.mau}</p>`; },
  xoaviet(b) { const a = b.closest('.cau'), t = $('textarea', a); const xoa = () => { t.value = ''; delete KHO.viet[t.dataset.viet]; luu(); $('.giai', a).innerHTML = ''; t.focus(); }; if (t.value.trim()) hopThoai('Xóa bài viết này?', 'Bài hiện tại sẽ mất để bạn viết lại từ trí nhớ.', [['Xóa và viết lại', xoa, 1], ['Giữ lại', '']]); else xoa(); },
  batdau: b => batDau(b.dataset.de), roi() { luu(); location.hash = '#/thi'; }, in: inPhieu, saoluu: saoLuu, khoiphuc: () => $('#tep').click(),
  nop() { const t = KHO.thi, n = t.ids.length + t.tl.length, k = [...Array(n)].filter((x, i) => !daTra(t, i)).length; hopThoai('Nộp bài?', k ? `Còn ${k} câu chưa trả lời.` : 'Bạn đã trả lời hết các câu.', [['Nộp bài', nopBai, 1], ['Làm tiếp', '']]); }
};
document.addEventListener('click', e => {
  const c = e.target.closest('[data-chon]'); if (c) return chonNgay(+c.dataset.chon);
  const l = e.target.closest('a[href^="#/"]'); if (l && !e.ctrlKey && !e.metaKey) { e.preventDefault(); if (location.hash === l.getAttribute('href')) hien(); else location.hash = l.getAttribute('href'); return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.hop) { $('#hop').close(); const f = sauHop[b.dataset.hop]; if (f) f(); }
  else if (b.dataset.toi) $('#c' + b.dataset.toi).scrollIntoView({ block: 'start' });
  else if (LAM[b.dataset.lam]) LAM[b.dataset.lam](b);
  else if (b.id === 'doi-nen') { KHO.nenHong = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; luu(); if (document.startViewTransition && DONG.bat()) document.startViewTransition(datNen); else datNen(); }
});
document.addEventListener('change', e => {
  const x = e.target, d = x.dataset, th = x.closest('[data-thi]');
  if (x.id === 'tep') { if (x.files[0]) khoiPhuc(x.files[0]); x.value = ''; return; }
  if (d.viec) { if (x.checked) KHO.muc[d.viec] = 1; else delete KHO.muc[d.viec]; luu(); capNhatLo(x); }
  else if (x.id === 'co-meo') { KHO.meo = x.checked; luu(); DONG.meoGoc(KHO.meo !== false); }
  else if (x.id === 'hieu-ung') { KHO.hieu = x.checked; luu(); datHieu(); if (x.checked) hien(); }
  else if (d.xem) { KHO.thi.co[d.xem] = x.checked; luu(); veO(); }
  else if (th && KHO.thi) { KHO.thi.tra[th.dataset.thi] = $$('.pa input:checked', th).map(i => +i.value); luu(); veO(); }
  else if (d.cham) { const i = $('[data-kq]').dataset.kq, [j, k] = d.cham.split(','); KHO.lichSu[i].cham[j][k] = +x.value; luu(); $('#tongkq').innerHTML = bangKQ(KHO.lichSu[i]); }
  else if (x.id === 'chisai') $$('[data-dung="1"]').forEach(a => { a.hidden = x.checked; });
});
document.addEventListener('input', e => {
  const d = e.target.dataset;
  if (d.viet) { KHO.viet[d.viet] = e.target.value; luu(); } else if (d.thitl && KHO.thi) { KHO.thi.viet[d.thitl] = e.target.value; luu(); veO(); }
});
function datNen() {
  const toi = KHO.nenHong === 'dark';
  document.documentElement.dataset.theme = toi ? 'dark' : 'light'; $('#doi-nen').setAttribute('aria-label', toi ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối');
}
function veTrang() {
  const [t, a, b] = location.hash.replace(/^#\/?/, '').split('/'), f = TRANG[t] || TRANG[''];
  $('#trang').innerHTML = (luuDuoc || WEB ? '' : '<div class="hop-loi"><b>Không lưu được tiến độ</b>Trình duyệt đang chặn lưu dữ liệu. Hãy mở trang bằng Chrome hoặc Edge ở chế độ thường, không dùng cửa sổ ẩn danh.</div>') + f(a, b);
  $$('nav a').forEach(x => { const k = x.getAttribute('href').slice(2) === (TRANG[t] ? t : ''); x.classList.toggle('dang', k); if (k) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  const thi = t === 'thi' && a === 'lam' && KHO.thi; document.body.classList.toggle('dang-thi', !!thi); clearInterval(dongHo); if (thi) chayGio();
  truot(); DONG.trangTri($('#trang')); MINDMAP.gan($('#trang')); docToi();
  if (!t || !TRANG[t]) mauDuong();
  if (t === 'thi' && a === 'kq' && KHO.lichSu[b]) { const d = tongDiem(KHO.lichSu[b]).tong; DONG.dem($('#sodiem'), 0, d, v => so(v, 2)); if (d >= 8) setTimeout(() => DONG.phao(innerWidth / 2, 260, 150), 700); }
}
function truot() { const a = $('nav a.dang'), k = $('.truot'); k.style.opacity = a ? 1 : 0; if (a) { k.style.width = a.offsetWidth + 'px'; k.style.transform = `translateX(${a.offsetLeft}px)`; } }
function docToi() { const h = document.documentElement.scrollHeight - innerHeight; $('#doc').style.transform = `scaleX(${/^#\/kien-thuc\/./.test(location.hash) && h > 0 ? Math.min(1, scrollY / h) : 0})`; }
function datHieu() { const b = KHO.hieu === undefined ? !matchMedia('(prefers-reduced-motion: reduce)').matches : KHO.hieu; document.documentElement.classList.toggle('tinh', !b); $('#hieu-ung').checked = b; $('#co-meo').checked = KHO.meo !== false; DONG.meoGoc(KHO.meo !== false); }
addEventListener('scroll', docToi, { passive: true });
let rongCu = innerWidth < 760; addEventListener('resize', () => { truot(); if (rongCu !== innerWidth < 760) { rongCu = innerWidth < 760; if ($('.duong')) { $('.duong').innerHTML = veDuong(); } } });
function hien() { const m = $('#trang'); m.classList.remove('vao'); veTrang(); scrollTo(0, 0); void m.offsetWidth; m.classList.add('vao'); clearTimeout(hien.h); hien.h = setTimeout(() => m.classList.remove('vao'), 1400); }
addEventListener('hashchange', hien); addEventListener('beforeunload', () => { if (KHO.thi) luu(); });
/* Mở nhiều thẻ cùng lúc: nhận dữ liệu mới từ thẻ kia để không ghi đè lên nhau */
addEventListener('storage', e => { if (e.key === KHOA && e.newValue) try { KHO = Object.assign(KHO, JSON.parse(e.newValue)); } catch (x) {} });
if (WEB) document.documentElement.classList.add('web');
datNen(); datHieu(); hien(); if (WEB) noiMay();
DONG.meoMach(() => { const id = location.hash.split('/')[2], c = CHUONG.find(x => x.id === id) || CHUONG[Math.floor(Math.random() * 11)]; return c.nhanh[Math.floor(Math.random() * c.nhanh.length)]; });
window.KIEM_TRA = { layCau, taoDe, tongDiem, KHO: () => KHO };
})();
