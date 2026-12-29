/* mindmap.js: sơ đồ tư duy cho cả môn và từng chương.
   Cách ghi: mỗi dòng là "Nhánh > ý | ý | ý". Dòng đầu là chữ ở giữa. */
const MM_DU = {
sdlc: `Quy trình phát triển phần mềm
4 pha SDLC > Planning: vì sao nên làm? | Analysis: ai dùng, làm gì, ở đâu, khi nào? | Design: hoạt động như thế nào? | Implementation: xây và bàn giao
Nhóm thác nước > Waterfall: tuần tự, yêu cầu đã rõ | V-model: mỗi pha gắn một mức kiểm thử | Sashimi: các pha chồng lấn
Giao từng đợt > Incremental: một phần, đủ chức năng | Iterative: cả hệ thống, thô rồi hoàn thiện dần
Unified Process > Inception: phạm vi, khả thi | Elaboration: rủi ro, kiến trúc | Construction: xây, pha lớn nhất | Transition: triển khai, đào tạo
Spiral > Rủi ro dẫn dắt | 1. Mục tiêu, phương án | 2. Xử lý rủi ro | 3. Phát triển, kiểm thử | 4. Kế hoạch vòng sau
Agile > Giao sớm, đón nhận thay đổi | Phần mềm chạy được là thước đo | Scrum, Kanban, XP
Phase gate > go: đi tiếp | kill: dừng hẳn | hold: tạm hoãn | recycle: làm lại`,
oo: `Hướng đối tượng
Đối tượng > Trạng thái: dữ liệu | Hành vi: thao tác | Lớp là khuôn, đối tượng là thể hiện
5 khái niệm > Trừu tượng hóa: chỉ giữ điều cần | Đóng gói: che dữ liệu bên trong | Thừa kế: là một loại của | Thông điệp: nhờ đối tượng khác làm | Đa hình: cùng lệnh, khác cách làm
SOLID > S: mỗi lớp một trách nhiệm | O: mở để mở rộng, đóng với sửa đổi | L: con thay được cha | I: tách giao diện nhỏ | D: phụ thuộc vào trừu tượng
So với cấu trúc > Cấu trúc: thủ tục và dữ liệu tách rời | Đối tượng: gói cả hai
Lợi ích > Sát thực tế | Tái sử dụng | Dễ mở rộng, thay đổi`,
uml: `OOAD và UML
Ba việc > OOA: tìm khái niệm trong miền bài toán | OOD: đối tượng phần mềm và tương tác | OOP: viết bằng ngôn ngữ lập trình
Mô hình > Là sự đơn giản hóa thực tế | Mục đích: nhìn thấy, đặc tả, hướng dẫn xây, ghi lại quyết định | Không một mô hình nào là đủ
UML > Là ngôn ngữ, không phải quy trình | Booch, Rumbaugh, Jacobson | OMG công nhận 1.1 năm 1997
Cấu trúc (tĩnh) > Lớp, Đối tượng | Gói, Thành phần | Triển khai | Cấu trúc đa hợp, Profile
Hành vi (động) > Use case | Hoạt động | Máy trạng thái | Tương tác: tuần tự, giao tiếp, thời khắc, bao quát
Góc nhìn 4+1 > Logical | Development | Process | Physical | +1: Use case
5 phẩm chất > Reusability: dùng lại | Reliability: ổn định | Robustness: chạy tốt khi có sự cố | Extensibility: dễ thêm | Maintainability: dễ sửa`,
qlda: `Quản lý dự án và khả thi
Ba yếu tố > Thời gian | Chi phí | Chức năng | Đổi một cái, hai cái kia đổi theo
System request > Project sponsor | Business need | Business requirements | Business value | Special issues
Khả thi > Kỹ thuật: xây được không? | Kinh tế: có nên xây không? | Tổ chức: xây xong có ai dùng?
Tính tiền > NPV = PV lợi ích − PV chi phí | ROI = lợi ích ròng / chi phí | Hòa vốn: khi nào thu lại đủ vốn
Công cụ > WBS: chia nhỏ công việc | Gantt: xem lịch | PERT: xem phụ thuộc, đường găng | Use-case points: ước lượng công sức
Phạm vi > Scope creep: yêu cầu phình ra | Timeboxing: giữ hạn, bớt chức năng`,
yc: `Thu thập yêu cầu
Chức năng > Hệ thống phải làm gì | Tiến trình và thông tin cần lưu | Ví dụ: đặt lịch hẹn mới
Phi chức năng > Vận hành | Hiệu năng | Bảo mật | Văn hóa và chính trị | Phải đo được
Kỹ thuật thu thập > Phỏng vấn: sâu | JAD: sâu, thống nhất nhiều bên | Bảng hỏi: rộng, rẻ | Tài liệu: chỉ biết as-is | Quan sát: thực tế đang làm
Chiến lược phân tích > Problem analysis: cải tiến nhỏ | Root cause: tìm nguyên nhân gốc | Duration: đo thời gian | Activity-based costing: đo chi phí
Đầu ra > Requirements definition | System proposal: tài liệu cuối pha phân tích`,
uc: `Biểu đồ Use Case
Tác nhân > Là vai trò, không phải cá nhân | Người hoặc hệ thống khác | Đứng ngoài khung
Tác nhân nối use case > Nét liền | Hai tác nhân cùng nối: VÀ | Muốn HOẶC: tạo tác nhân cha
include > LUÔN xảy ra | Mũi tên từ gốc sang phần được gộp | Dấu hiệu: bắt buộc, mỗi lần đều
extend > CÓ THỂ xảy ra | Mũi tên từ phần mở rộng về gốc | Dấu hiệu: nếu, khi, tùy chọn
Tổng quát hóa > Là một loại của | Từ con lên cha | Tam giác rỗng, nét liền
Đặc tả > Tiền và hậu điều kiện | Trigger: external, temporal | Luồng chính | Luồng thay thế
Lỗi hay gặp > Vẽ thành quy trình | Xé nhỏ từng bước | Ngược chiều extend`,
ad: `Biểu đồ hoạt động
HOẶC: hình thoi > Decision: đi một nhánh theo guard | Merge: tới là đi, không chờ
VÀ: thanh đậm > Fork: tách song song | Join: chờ đủ mới đi
Kết thúc > Activity final: dừng tất cả | Flow final: dừng một luồng
Token > Initial phát một token | Hành động cần token ở mọi cạnh vào | Xong thì phát ra mọi cạnh ra
Ghép cặp > decision với merge | fork với join | Hai cạnh ra không có thoi là song song
Nâng cao > Swimlane: ai chịu trách nhiệm | Exception handler: thay hành động bị lỗi | Interruptible region: hủy cả vùng | Central buffer: đọc là mất, Data store: đọc là chép`,
cd: `Biểu đồ lớp
Phạm vi > + public: mọi nơi | - private: chỉ bên trong | # protected: lớp và lớp con | ~ package: cùng gói
Bội số > Lấy MỘT ở đầu này, đếm đầu kia | Ghi số ở đầu ĐỐI DIỆN | 0..*: có thể chưa có | 1..*: ít nhất một
Kết tập > Thoi rỗng ở phía tổng thể | Bộ phận sống độc lập
Hợp thành > Thoi đặc ở phía tổng thể | Xóa tổng thể, mất bộ phận | Phía tổng thể tối đa 1
Thừa kế > Tam giác rỗng ở phía cha | Con là một loại của cha
Liên kết > Tên, vai trò, chiều duyệt | Lớp liên kết: quan hệ có thuộc tính riêng | xor: chỉ một trong hai
Vẽ từ văn bản > Danh từ là lớp | Tính chất là thuộc tính | Động từ là thao tác hoặc liên kết`,
sq: `Biểu đồ tuần tự
Hai trục > Ngang: các đối tượng | Dọc: thời gian, từ trên xuống
Thông điệp > Đồng bộ: đầu đặc, có chờ | Bất đồng bộ: đầu mở, không chờ | Trả lời: nét đứt
Thứ tự > Cùng lifeline: trên trước dưới sau | Không chung lifeline: tùy ý | Gửi luôn trước nhận
Sang biểu đồ lớp > Phương thức thuộc lớp NHẬN | Bên gửi chỉ là bên gọi
Khung > alt: chọn một nhánh | opt: có hoặc không | loop(min,max): lặp | par: đồng thời | break: ngoại lệ, bỏ phần còn lại
Biểu đồ giao tiếp > Nhấn vào ai với ai | Đánh số 1, 1.1, 1.1.1`,
st: `Máy trạng thái
Nhãn chuyển tiếp > sự kiện [điều kiện] / hành động | Guard sai: bỏ qua sự kiện
Thứ tự > 0. Xét guard trước | 1. exit trạng thái cũ | 2. Hành động trên mũi tên | 3. entry trạng thái mới
Trong trạng thái > entry: khi vào | do: trong lúc ở | exit: khi rời
Trong và ngoài > Internal: không chạy exit, entry | External: có chạy exit, entry
Sự kiện > Signal, Call | Time: after, when | Change: xét liên tục | Completion: việc bên trong đã xong
Phức hợp > Composite: một con hoạt động | Orthogonal: mỗi vùng một con | H: nhớ cùng mức | H*: nhớ mọi mức`,
kt: `Đối chiếu chéo
Use case > Với đặc tả: một đối một | Tác nhân trong đặc tả phải có trên biểu đồ
Hoạt động > Mỗi hành động có trong đặc tả | Cùng thứ tự
Tuần tự > Thông điệp là thao tác của lớp nhận | alt khớp decision | par khớp fork
Đối tượng > Số liên kết đúng bội số của lớp
4 bước sửa lỗi > 1. Gạch chân quy tắc trong đề | 2. Chạy thử một ca cụ thể | 3. Ghi hậu quả sai | 4. Sửa ít nhất, chạy lại ca đó`,
bs: `Bổ sung ngoài slide
DFD > Tiến trình: động từ | Luồng, kho, tác nhân ngoài: danh từ | Kho và tác nhân phải nối qua tiến trình | Mức con cân bằng mức cha
ERD sang bảng > 1 - nhiều: khóa ngoại phía nhiều | Nhiều - nhiều: bảng trung gian | 1 - 1: khóa ngoại một trong hai
Chuẩn hóa > 1NF: mỗi ô một giá trị | 2NF: không phụ thuộc một phần khóa | 3NF: không phụ thuộc bắc cầu
Giao diện > Nhất quán, ít thao tác | Báo lỗi rõ, chỉ cách sửa | Cho hoàn tác`
};
/* cả môn: bốn nhóm, mỗi ý mở mindmap của một chương */
const MM_MON = [['Nền tảng', { sdlc: 'SDLC: làm theo thứ tự nào', oo: 'Hướng đối tượng: nhìn mọi thứ là đối tượng', uml: 'UML: vẽ bằng ký hiệu chung' }], ['Khởi động dự án', { qlda: 'Quản lý dự án: có đáng làm không', yc: 'Yêu cầu: khách cần gì' }], ['Hệ thống làm gì', { uc: 'Use case: ai nhờ được việc gì', ad: 'Hoạt động: các bước chạy ra sao' }], ['Bên trong có gì', { cd: 'Lớp: những loại đối tượng nào' }], ['Bên trong chạy ra sao', { sq: 'Tuần tự: ai gọi ai, theo thứ tự nào', st: 'Trạng thái: một đối tượng đổi ra sao' }], ['Soát lại', { kt: 'Đối chiếu chéo: các biểu đồ có khớp không', bs: 'Bổ sung: DFD, ERD, giao diện' }]];
const MINDMAP = (() => {
  const MAU = ['#ffd166', '#ff9fc2', '#a5dfc0', '#b9d3ff', '#dcc2ff', '#ffbf9b', '#f7e08a'];
  const doc = id => { const [goc, ...d] = MM_DU[id].split('\n'); return { goc, nhanh: d.map(x => { const k = x.indexOf(' > '); return { ten: x.slice(0, k), la: x.slice(k + 3).split(' | ') }; }) }; };
  const mon = () => ({ goc: 'Phân tích và Thiết kế Hệ thống', nhanh: MM_MON.map(([ten, o]) => ({ ten, la: Object.keys(o).map(k => `<a href="#/mindmap/${k}">${o[k]}</a>`) })) });
  function html(id) {
    const m = id ? doc(id) : mon(); let i = 0;
    /* chia hai bên sao cho số ý gần bằng nhau */
    const tong = m.nhanh.reduce((s, n) => s + n.la.length + 1, 0); let dem = 0, cat = 0; while (dem < tong / 2 - 1) dem += m.nhanh[cat++].la.length + 1;
    const ve = n => { const c = i++; return `<li class="mm-n" style="--mm:${MAU[c % MAU.length]}"><button type="button" class="mm-t" aria-expanded="true">${n.ten}</button><ul>${n.la.map(x => `<li><span>${x.replace(/^([^:<]{1,26}):/, '<b>$1:</b>')}</span></li>`).join('')}</ul></li>`; };
    return `<div class="mm-bo"><div class="hang mm-nut"><button type="button" class="nut" data-mm="gap">Gập hết để tự nhớ</button><button type="button" class="nut" data-mm="mo">Mở hết</button></div>
    <div class="mm"><svg class="mm-day" aria-hidden="true"></svg><div class="mm-g">${`<svg viewBox="-34 -66 68 68" aria-hidden="true">${meo(0, 1, { m: 'vui', t: 'len' })}</svg>`}<b>${m.goc}</b></div><ul class="mm-c mm-p">${m.nhanh.slice(0, cat).map(ve).join('')}</ul><ul class="mm-c mm-tr">${m.nhanh.slice(cat).map(ve).join('')}</ul></div></div>`;
  }
  function day(b) {
    const g = b.getBoundingClientRect(); if (!g.width) return; const z = b.offsetWidth / g.width, v = b.querySelector('.mm-day'), o = e => { const r = e.getBoundingClientRect(); return { x: (r.left - g.left) * z, y: (r.top - g.top) * z, w: r.width * z, h: r.height * z }; };
    const c = o(b.querySelector('.mm-g')), hep = g.width * z < 560; let s = '';
    b.querySelectorAll('.mm-n').forEach(n => {
      const t = o(n.querySelector('.mm-t')), tr = !hep && t.x + t.w < c.x + c.w / 2, m = n.style.getPropertyValue('--mm');
      const x1 = hep ? 14 : tr ? c.x + 6 : c.x + c.w - 6, y1 = hep ? c.y + c.h - 4 : c.y + c.h / 2, x2 = tr ? t.x + t.w : t.x, y2 = t.y + t.h / 2;
      s += hep ? `<path d="M${x1} ${y1}V${y2 - 12}Q${x1} ${y2} ${x2} ${y2}" stroke="${m}" stroke-width="4" pathLength="1"/>` : `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" stroke="${m}" stroke-width="5" pathLength="1"/>`;
      if (!n.classList.contains('gap')) n.querySelectorAll('li').forEach(l => {
        const q = o(l), a = hep ? t.x + 18 : tr ? t.x : t.x + t.w, y = hep ? t.y + t.h : y2, e = tr ? q.x + q.w : q.x, f = q.y + q.h / 2;
        s += hep ? `<path class="la" d="M${a} ${y}V${f - 8}Q${a} ${f} ${e} ${f}" stroke="${m}" stroke-width="2.5" pathLength="1"/>` : `<path class="la" d="M${a} ${y}C${(a + e) / 2} ${y} ${(a + e) / 2} ${f} ${e} ${f}" stroke="${m}" stroke-width="2.5" pathLength="1"/>`;
      });
    });
    v.innerHTML = s;
  }
  const doi = new ResizeObserver(d => d.forEach(x => day(x.target)));
  const thay = new IntersectionObserver(d => d.forEach(x => { if (x.isIntersecting) { x.target.classList.add('hien'); thay.unobserve(x.target); } }), { threshold: .12 });
  const gan = goc => { doi.disconnect(); const dg = goc.querySelector('.mm-ds .dang'); if (dg) dg.parentNode.scrollLeft = dg.offsetLeft - 60; goc.querySelectorAll('.mm').forEach(b => { day(b); doi.observe(b); thay.observe(b); }); };
  const dat = (n, g) => { n.classList.toggle('gap', g); n.querySelector('.mm-t').setAttribute('aria-expanded', !g); };
  document.addEventListener('click', e => {
    const t = e.target.closest('.mm-t'), b = e.target.closest('[data-mm]');
    if (t) { const n = t.parentNode; dat(n, !n.classList.contains('gap')); day(n.closest('.mm')); }
    else if (b) { const m = b.closest('.mm-bo'); m.querySelectorAll('.mm-n').forEach(n => dat(n, b.dataset.mm === 'gap')); day(m.querySelector('.mm')); }
  });
  return { html, gan };
})();
