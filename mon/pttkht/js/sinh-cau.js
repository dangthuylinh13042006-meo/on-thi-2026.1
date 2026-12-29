/* sinh-cau.js: sinh câu hỏi mới có đáp án được TÍNH RA, không viết tay.
   Mỗi hàm nhận bộ số ngẫu nhiên r và trả về { q, pa: [[phương án, đúng?]], gt, hinh? }.
   Cùng một hạt giống luôn cho cùng một câu, nên chỉ cần lưu mã câu. */
function taoNgauNhien(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.so = (m, n) => m + Math.floor(r() * (n - m + 1));
  r.chon = a => a[Math.floor(r() * a.length)];
  r.tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}
/* Mọi cách đan xen các nhánh; dung = true: dừng ngay khi có một nhánh chạy hết (activity final) */
function danXen(nhanh, dung) {
  const kq = [];
  (function di(vt, da) {
    if (dung && vt.some((v, i) => v === nhanh[i].length)) { kq.push(da); return; }
    if (vt.every((v, i) => v === nhanh[i].length)) { kq.push(da); return; }
    nhanh.forEach((b, i) => { if (vt[i] < b.length) { const u = vt.slice(); u[i]++; di(u, da.concat(b[vt[i]])); } });
  })(nhanh.map(() => 0), []);
  return kq;
}
function cauLuong(r, kieu) {
  const chu = 'BCDEFG'.split(''), hinhDang = r.chon(kieu === 'thoi' ? [[2, 1], [1, 2], [2, 2], [1, 1, 1]] : [[2, 1], [1, 2], [2, 2], [1, 1, 1], [1, 1]]);
  let k = 0; const ten = r.tron(chu.slice(0, hinhDang.reduce((a, b) => a + b, 0)));
  const nhanh = hinhDang.map(n => ten.slice(k, k += n)), sau = kieu === 'final' ? [] : [chu[ten.length]];
  const ds = kieu === 'thoi' ? nhanh : danXen(nhanh, kieu === 'final');
  const dung = [...new Set(ds.map(x => ['A', ...x, ...sau].join('->')))], la = new Set(dung);
  /* phương án sai: lấy từ cách đọc nhầm hay gặp và từ các hoán vị */
  const nham = [];
  const them = x => { const s = ['A', ...x].join('->'); if (!la.has(s) && !nham.includes(s)) nham.push(s); };
  if (kieu !== 'join') danXen(nhanh).forEach(x => them([...x, ...sau]));
  if (kieu !== 'thoi') nhanh.forEach(x => them([...x, ...sau]));
  if (kieu === 'join') danXen(nhanh, true).forEach(x => them([...x, ...sau]));
  for (let i = 0; i < 12; i++) them(r.tron([...ten, ...sau]));
  const nDung = Math.min(dung.length, r.so(1, 2));
  const pa = [...r.tron(dung).slice(0, nDung).map(x => [x, 1]), ...r.tron(nham.slice(0, 6)).slice(0, 4 - nDung).map(x => [x, 0])];
  const gt = {
    join: `Có fork và join. Join chờ đủ mọi nhánh, nên chuỗi đúng phải có đủ ${ten.slice().sort().join(', ')}, giữ thứ tự trong từng nhánh (${nhanh.map(b => b.join(' rồi ')).join('; ')}), và ${sau[0]} luôn ở cuối.`,
    final: `Không có join, các nhánh vào thẳng activity final. Nhánh nào chạy hết trước thì mọi thứ dừng ngay. Các nhánh là: ${nhanh.map(b => b.join(' rồi ')).join('; ')}. Chuỗi đúng phải kết thúc đúng lúc có một nhánh vừa xong.`,
    thoi: `Hình thoi đầu là decision nên chỉ đi một nhánh: ${nhanh.map(b => b.join(' rồi ')).join(', hoặc ')}. Sau merge là ${sau[0]}.`
  }[kieu];
  return { q: 'Những chuỗi hành động nào có thể xảy ra đến khi kết thúc?' + (kieu === 'thoi' ? ' (Hai hình thoi là decision và merge.)' : ''), pa, gt, hinh: () => hinhNhanh({ truoc: ['A'], nhanh, kieu, sau }) };
}
const TEN_QH = [['Đặt hàng', 'Kiểm tra mã giảm giá'], ['Đăng ký học phần', 'Gửi email xác nhận'], ['Thanh toán', 'In hóa đơn'], ['Đặt phòng', 'Gửi tin nhắn xác nhận'], ['Nộp bài tập', 'Kiểm tra đạo văn'], ['Gửi xe', 'Chụp ảnh biển số'], ['Khám bệnh', 'Chụp X-quang'], ['Mượn sách', 'Kiểm tra thẻ'], ['Rút tiền', 'Xác thực vân tay'], ['Giao hàng', 'Chụp ảnh gói hàng']];
const SINH = {
  ad1: ['ad', r => cauLuong(r, 'join')],
  ad2: ['ad', r => cauLuong(r, 'final')],
  ad3: ['ad', r => cauLuong(r, 'thoi')],
  uc1: ['uc', r => {
    const [a, b] = r.chon(TEN_QH), luon = r() < 0.5;
    const cau = luon ? r.chon([`Mỗi lần "${a}", hệ thống luôn thực hiện "${b}".`, `"${a}" không thể hoàn thành nếu thiếu "${b}".`]) : r.chon([`Khi "${a}", người dùng có thể chọn thêm "${b}" hoặc bỏ qua.`, `Chỉ trong một số trường hợp, "${a}" mới kèm theo "${b}".`]);
    const p = [`${a} «include» ${b}`, `${b} «extend» ${a}`, `${b} «include» ${a}`, `${a} «extend» ${b}`], d = luon ? 0 : 1;
    return { q: `${cau} Quan hệ nào đúng? (X «q» Y nghĩa là mũi tên đi từ X đến Y.)`, pa: p.map((x, i) => [x, i === d]), gt: luon ? 'Bắt buộc, luôn xảy ra là include. Mũi tên đi từ use case gốc đến use case được gộp.' : 'Tùy chọn, có điều kiện là extend. Mũi tên đi từ phần mở rộng về use case gốc.' };
  }],
  uc2: ['uc', r => {
    const [a, b] = r.chon(TEN_QH), inc = r() < 0.5;
    const p = [`Mỗi lần ${a} đều thực hiện ${b}`, `${a} chỉ kèm ${b} trong một số trường hợp`, `Mỗi lần ${b} đều thực hiện ${a}`, `${b} là một loại ${a}`];
    return { q: 'Hình sau nghĩa là gì?', pa: p.map((x, i) => [x, i === (inc ? 0 : 1)]), gt: inc ? 'include là luôn thực hiện. Đọc theo mũi tên: gốc gồm phần được chỉ tới.' : 'extend là tùy chọn. Mũi tên chỉ về use case gốc.', hinh: () => G(inc ? { a: ['uc', 80, 40, a, 145], b: ['uc', 360, 40, b, 165] } : { b: ['uc', 80, 40, b, 165], a: ['uc', 360, 40, a, 145] }, [inc ? 'a~>b:«include»' : 'b~>a:«extend»']) };
  }],
  sq1: ['sq', r => {
    /* thứ tự gửi: m_i trước m_j nếu có đường đi nhân quả từ lúc gửi i tới lúc gửi j */
    const L = ['a', 'b', 'c', 'd']; let ms, truoc, hv, dung, sai;
    const hoanVi = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    do {
      ms = [0, 1, 2].map(() => { const i = r.so(0, 3); let j; do j = r.so(0, 3); while (j === i || Math.abs(i - j) > 2); return [i, j]; });
      const su = []; ms.forEach((m, i) => su.push({ i, l: m[0], g: 1 }, { i, l: m[1], g: 0 }));
      const n = su.length, d = su.map((x, p) => su.map((y, q) => (x.g && !y.g && x.i === y.i) || (x.l === y.l && p < q)));
      for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (d[i][k] && d[k][j]) d[i][j] = true;
      truoc = (i, j) => d[2 * i][2 * j];
      hv = p => p.every((x, u) => p.every((y, v) => !(u < v && truoc(y, x))));
      dung = hoanVi.filter(hv); sai = hoanVi.filter(p => !hv(p));
    } while (!dung.length || sai.length < 2);
    const t = p => p.map(x => 'm' + (x + 1)).join('->'), n = Math.min(dung.length, 2);
    const rb = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j && truoc(i, j)) rb.push(`m${i + 1} phải trước m${j + 1}`);
    return { q: 'Các thông điệp đều bất đồng bộ. Chọn trình tự GỬI thông điệp có thể xảy ra.', pa: [...r.tron(dung).slice(0, n).map(p => [t(p), 1]), ...r.tron(sai).slice(0, 4 - n).map(p => [t(p), 0])], gt: `Thứ tự chỉ bị ràng buộc trên cùng một lifeline, và một thông điệp phải gửi rồi mới nhận được. Ở đây: ${rb.join('; ')}. Các cặp còn lại đổi chỗ được.`, hinh: () => S(L.map(x => x + '=:' + x.toUpperCase()), ms.map((m, i) => `${L[m[0]]}>>${L[m[1]]}:m${i + 1}`), '', 100) };
  }],
  sq2: ['sq', r => {
    const pt = r.tron(['mo()', 'luu()', 'tinh()', 'kiemTra()', 'gui()', 'dong()']).slice(0, 4), L = ['A', 'B', 'C']; let ms, x;
    do { ms = pt.map(() => { const i = r.so(0, 2); return [i, (i + r.so(1, 2)) % 3]; }); x = r.so(0, 2); } while (!ms.some(m => m[1] === x) || ms.every(m => m[1] === x));
    return { q: `Theo biểu đồ, lớp ${L[x]} cần có những phương thức nào?`, pa: pt.map((p, i) => [p, ms[i][1] === x]), gt: `Phương thức thuộc lớp NHẬN thông điệp. Chỉ cần tìm các mũi tên chỉ vào lifeline của ${L[x]}.`, hinh: () => S(L.map(l => `${l}=${l.toLowerCase()}:${l}`), ms.map((m, i) => `${L[m[0]]}>${L[m[1]]}:${pt[i]}`)) };
  }],
  sq3: ['sq', r => {
    const a = r.so(1, 3), b = a + r.so(2, 4), k = r.so(0, b + 2), kq = Math.min(b, Math.max(a, k));
    const s = [...new Set([kq, a, b, k, kq + 1, kq + 2, kq + 3])].slice(0, 4);
    return { q: `Khung loop(${a},${b}) có điều kiện. Điều kiện ${k ? `đúng trong ${k} lần lặp đầu rồi sai` : 'sai ngay từ đầu'}. Khối trong khung chạy mấy lần?`, pa: s.map(v => [String(v), v === kq]), gt: `loop(min,max): luôn chạy đủ ${a} lần, sau đó chỉ chạy tiếp khi điều kiện còn đúng, nhiều nhất ${b} lần. Kết quả là ${kq}.` };
  }],
  cd1: ['cd', r => {
    const [a, b] = r.chon([['Khoa', 'Giảng viên'], ['Hãng bay', 'Chuyến bay'], ['Tác giả', 'Bài báo'], ['Bác sĩ', 'Lịch khám'], ['Kho', 'Lô hàng'], ['Lớp', 'Thời khóa biểu'], ['Chủ nhà', 'Căn hộ'], ['Nhóm', 'Đồ án']]);
    const M = { '1': 'đúng một', '0..1': 'nhiều nhất một, có thể không có', '0..*': 'không, một hoặc nhiều', '1..*': 'ít nhất một' }, K = Object.keys(M);
    const y = r.chon(K); let x; do x = r.chon(K); while (x === y);
    const t = (p, q) => `Đầu ${a}: ${p}; đầu ${b}: ${q}`, khac = r.tron(K.filter(k => k !== x && k !== y));
    return { q: `Mỗi ${a} gắn với ${M[y]} ${b}. Mỗi ${b} gắn với ${M[x]} ${a}. Ghi bội số thế nào?`, pa: [[t(x, y), 1], [t(y, x), 0], [t(x, khac[0]), 0], [t(khac[0], y), 0]], gt: `Cố định một ${a}, đếm ${b}, ghi kết quả ở ĐẦU KIA (đầu ${b}): ${y}. Cố định một ${b}, đếm ${a}: ${x}, ghi ở đầu ${a}.` };
  }],
  st1: ['st', r => {
    const x0 = r.so(1, 5), a = r.so(1, 4), b = r.so(2, 3), c = r.so(1, 5), nhan = r() < 0.5;
    const s1 = x0 + a, s2 = nhan ? s1 * b : s1 + b, kq = s2 + c;
    const khac = [(nhan ? x0 * b : x0 + b) + c, s2, s1, kq + 1, kq + 2, kq - 1].filter((v, i, z) => v !== kq && z.indexOf(v) === i).slice(0, 3);
    return { q: 'Hệ thống vào S1 rồi sự kiện e xảy ra. Sau khi đã vào S2, x bằng bao nhiêu?', pa: [[String(kq), 1], ...khac.map(v => [String(v), 0])], gt: `Thứ tự: exit của S1, hành động trên mũi tên, entry của S2. x = ${x0} → ${s1} → ${s2} → ${kq}.`, hinh: () => G({ a: ['state', 110, 45, `S1\nentry / x = ${x0}\nexit / x = x + ${a}`, 150, 66], b: ['state', 440, 45, `S2\nentry / x = x + ${c}`, 150, 50] }, [`a>b:e / x = x ${nhan ? '*' : '+'} ${b}`]) };
  }],
  st2: ['st', r => {
    const [tt, sk] = r.chon([[['Mới', 'Đã trả', 'Đang giao', 'Đã hủy'], ['thanhToan', 'giao', 'huy']], [['Nháp', 'Chờ duyệt', 'Đã duyệt', 'Đã xóa'], ['nop', 'duyet', 'xoa']], [['Trống', 'Đã giữ', 'Có khách', 'Bảo trì'], ['giuPhong', 'nhanPhong', 'baoTri']]]);
    const ch = r.tron([0, 1, 2, r.so(0, 2)]).slice(0, 4); let s = 0; const vet = [tt[0]];
    ch.forEach(e => { if (s === 0 && e === 0) s = 1; else if (s === 1 && e === 1) s = 2; else if (s === 0 && e === 2) s = 3; vet.push(tt[s]); });
    return { q: `Bắt đầu ở ${tt[0]}. Chuỗi sự kiện: ${ch.map(e => sk[e]).join(', ')}. Trạng thái cuối là gì?`, pa: tt.map((x, i) => [x, i === s]), gt: `Sự kiện không có mũi tên ở trạng thái hiện tại thì bị bỏ qua. Lần lượt: ${vet.join(' → ')}.`, hinh: () => G({ i: ['init', 0, 40], a: ['state', 95, 40, tt[0], 90], b: ['state', 330, 40, tt[1], 100], c: ['state', 570, 40, tt[2], 100], d: ['state', 95, 145, tt[3], 90] }, ['i>a', `a>b:${sk[0]}`, `b>c:${sk[1]}`, `a>d:${sk[2]}`]) };
  }]
};
