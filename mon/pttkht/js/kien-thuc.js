/* kien-thuc.js: kho kiến thức. Mỗi chương: id, chủ đề, nguồn slide, nội dung, tóm tắt nhanh, bài tự viết lại. */
const vang = s => `<div class="hop-vang"><b>Quy tắc vàng</b>${s}</div>`;
const loi = s => `<div class="hop-loi"><b>Lỗi thường gặp</b>${s}</div>`;
const bang = (h, r) => `<div class="cuon"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(d => `<tr>${d.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ds = (...a) => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const so = (...a) => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;

const CHUONG = [
{ id: 'sdlc', cd: 'sdlc', ten: 'Quy trình phát triển phần mềm (SDLC)', nguon: 'Ch01_SDLC', muc: 'Vừa',
html: () => `
<h3>1. SDLC là gì, vì sao cần quy trình</h3>
<p>SDLC (Systems Development Life Cycle) là vòng đời phát triển hệ thống. Phần mềm khó nhìn thấy lỗi bằng mắt: chương trình sai hay bài kiểm thử sai đều khó biết chắc. Quy trình đóng vai trò bản đồ đường đi để nhóm phát hiện lỗi sớm.</p>
<h3>2. Bốn pha của SDLC</h3>
${bang(['Pha', 'Câu hỏi', 'Việc chính', 'Đầu ra'], [
['<b>Planning</b><br>Lập kế hoạch', 'Vì sao nên làm?', 'Khởi tạo dự án, lập kế hoạch công việc (workplan)', 'Yêu cầu hệ thống, workplan'],
['<b>Analysis</b><br>Phân tích', 'Ai dùng, hệ thống làm gì, ở đâu, khi nào?', 'Chiến lược phân tích, thu thập yêu cầu, xây mô hình phân tích', 'System proposal'],
['<b>Design</b><br>Thiết kế', 'Hệ thống hoạt động như thế nào?', 'Mua hay tự xây, kiến trúc và giao diện, CSDL và file, chương trình', 'Đặc tả hệ thống'],
['<b>Implementation</b><br>Cài đặt', 'Xây và bàn giao', 'Xây dựng, lắp đặt, kế hoạch hỗ trợ', 'Hệ thống chạy được']])}
<h3>3. Nhóm thác nước</h3>
<p><b>Waterfall</b> đi tuần tự: Yêu cầu → Thiết kế → Cài đặt → Kiểm thử → Triển khai → Bảo trì. Dựa trên ba giả định: yêu cầu đã rõ và không đổi, nhóm từng làm phần mềm tương tự, việc chuyển yêu cầu thành sản phẩm gần như hoàn hảo. Chi phí sửa lỗi tăng rất nhanh khi phát hiện muộn.</p>
${G({ a: ['act', 60, 25, 'Yêu cầu', 90], b: ['act', 165, 60, 'Thiết kế', 90], c: ['act', 270, 95, 'Cài đặt', 90], d: ['act', 375, 130, 'Kiểm thử', 90], e: ['act', 480, 165, 'Triển khai', 90], f: ['act', 585, 200, 'Bảo trì', 90] }, ['a>b@165,25', 'b>c@270,60', 'c>d@375,95', 'd>e@480,130', 'e>f@585,165'], 'Mô hình thác nước: từng pha nối tiếp')}
${bang(['Mô hình', 'Ý chính', 'Ưu điểm', 'Nhược điểm', 'Dùng khi'], [
['<b>Waterfall</b>', 'Tuần tự, dự đoán trước (predictive)', 'Đơn giản, dễ hiểu, dễ dự đoán, hiệu quả', 'Khó thay đổi, lỗi và vấn đề tích hợp lộ ra muộn', 'Bài toán đã biết, giải pháp đã biết'],
['<b>V-model</b>', 'Mỗi pha định nghĩa gắn với một mức kiểm thử', 'Phát hiện khiếm khuyết sớm hơn', 'Tốn nhiều việc hơn ở đầu dự án', 'Yêu cầu còn mơ hồ, cần xác nhận sớm'],
['<b>Sashimi</b>', 'Các pha <b>chồng lấn</b> nhau', 'Rút ngắn thời gian, người khác kỹ năng bắt đầu sớm', 'Có thể phải làm lại', 'Cần nhanh, chấp nhận rủi ro làm lại'],
['<b>Incremental</b>', 'Nhiều thác nước nhỏ, mỗi phần giao một increment', 'Giao giá trị sớm, có phản hồi giữa các phần', 'Có thể làm lại, tốn hơn', 'Lợi khi giao sớm một phần'],
['<b>Unified Process</b>', 'Lặp và tăng dần, lấy kiến trúc làm trung tâm', 'Thích nghi, chất lượng, tái sử dụng, giảm rủi ro', 'Phức tạp, tốn tài nguyên, quá nặng cho dự án nhỏ', 'Dự án lớn, rủi ro, chưa rõ hết yêu cầu'],
['<b>Spiral</b>', 'Chu trình 4 bước, <b>rủi ro dẫn dắt</b>', 'Thích nghi, có điểm dừng go/no-go, ít lãng phí', 'Phức tạp, tốn quản lý, cần các bên tham gia', 'Dự án rất lớn, rủi ro cao']])}
<h3>4. Incremental khác Iterative thế nào</h3>
${bang(['', 'Incremental (tăng dần)', 'Iterative (lặp)'], [['Mỗi lần giao', 'Một <b>phần</b> của hệ thống, phần đó đầy đủ chức năng', '<b>Toàn bộ</b> hệ thống, chức năng còn thô rồi hoàn thiện dần'], ['Hình dung', 'Xếp từng mảnh ghép', 'Vẽ phác cả bức tranh rồi tô đậm dần']])}
<p>Thực tế nhiều tổ chức kết hợp cả hai.</p>
<h3>5. Unified Process: 4 pha và cột mốc</h3>
${bang(['Pha', 'Việc chính', 'Cột mốc'], [
['<b>Inception</b> (ngắn)', 'Phạm vi, tính khả thi, mua hay xây, lịch và chi phí sơ bộ', 'Lifecycle Objective'],
['<b>Elaboration</b>', 'Nắm yêu cầu, xử lý rủi ro đã biết, kiểm chứng kiến trúc', 'Lifecycle Architecture'],
['<b>Construction</b> (lớn nhất)', 'Xây phần mềm qua nhiều vòng lặp, mỗi vòng ra một bản', 'Initial Operational Capability'],
['<b>Transition</b>', 'Triển khai, lấy phản hồi, chuyển đổi, đào tạo người dùng', 'Bàn giao sản phẩm']])}
<p>Biến thể: RUP (9 lĩnh vực, 6 thực hành tốt), Enterprise UP, OpenUP và Agile UP (nhẹ hơn).</p>
<h3>6. Spiral: 4 bước mỗi vòng</h3>
${so('Xác định mục tiêu, ràng buộc, phương án', 'Nhận diện và xử lý rủi ro', 'Phát triển và kiểm thử', 'Lập kế hoạch vòng tiếp theo (bản thân bước này là một phase gate)')}
<p>Barry Boehm mô tả năm 1986. Rủi ro quyết định mức công sức và mức chi tiết.</p>
<h3>7. Phase gate</h3>
<p>Điểm kiểm tra giữa các pha: xem chất lượng bước trước, lý do kinh doanh còn hợp lý không, kế hoạch bước sau có ổn không. Kết quả là <b>go / kill / hold / recycle</b>. Ưu: loại sớm dự án kém. Nhược: cơ cấu cứng có thể cản sáng tạo.</p>
<h3>8. Agile</h3>
<p>12 nguyên tắc, nhớ theo 4 nhóm: <b>khách hàng</b> (giao sớm, đón nhận thay đổi, giao thường xuyên theo tuần), <b>con người</b> (làm việc hằng ngày với bên nghiệp vụ, tin cá nhân có động lực, gặp trực tiếp), <b>sản phẩm</b> (phần mềm chạy được là thước đo tiến độ, chất lượng kỹ thuật, đơn giản), <b>nhóm</b> (nhịp độ bền vững, tự tổ chức, định kỳ nhìn lại). Ví dụ: Scrum, Kanban, XP, Crystal, FDD, DSDM.</p>
<h3>9. Chọn mô hình theo tình huống trong slide</h3>
${bang(['Tình huống', 'Dấu hiệu', 'Khuyến nghị'], [
['Công ty X làm hệ thống cho kho Y, đã làm ở kho khác', 'Biết bài toán, biết giải pháp', 'Waterfall, Sashimi hoặc V-model'],
['Bệnh viện quốc tế nhiều chi nhánh', 'Khá rõ, chỉ lạ ở quy mô, lợi khi giao từng đợt', 'Incremental'],
['Nhu cầu và kết quả đều chưa rõ, rất lớn', 'Rủi ro rất cao', 'Spiral'],
['Thay hệ thống cũ, kiến trúc là then chốt, nhiều bên liên quan', 'Một phần chưa biết, cỡ vừa', 'Unified Process hoặc Agile']])}
${loi(ds('Đảo thứ tự thác nước. Đúng là Phân tích → Thiết kế → Cài đặt → Kiểm thử → Triển khai.', 'Nói UML là một quy trình phát triển. UML chỉ là ngôn ngữ mô hình hóa.', 'Lẫn "cài đặt" (viết mã) với "lắp đặt" (đưa vào vận hành).'))}`,
nhanh: ['4 pha SDLC: Lập kế hoạch → Phân tích → Thiết kế → Cài đặt.', 'Thác nước: Phân tích → Thiết kế → Cài đặt → Kiểm thử → Triển khai (→ Bảo trì).', 'V-model: kiểm thử gắn với từng pha. Sashimi: các pha chồng lấn.', 'Incremental: một phần hệ thống, đủ chức năng. Iterative: cả hệ thống, chức năng thô dần thành tinh.', 'UP: Inception, Elaboration, Construction, Transition. Construction lớn nhất.', 'Spiral: rủi ro dẫn dắt, 4 bước, dự án rất lớn và rủi ro cao.', 'Gate: go / kill / hold / recycle.'],
viet: [{ q: 'So sánh Waterfall và Spiral. Khi nào chọn mỗi mô hình?', y: ['Waterfall tuần tự, dự đoán trước', 'Spiral lặp theo vòng, rủi ro dẫn dắt', 'Waterfall khi yêu cầu rõ, nhóm đã quen', 'Spiral khi dự án rất lớn, rủi ro cao', 'Nêu một nhược điểm của mỗi mô hình'], mau: 'Waterfall thực hiện các pha nối tiếp nhau, dễ hiểu và dễ dự đoán, phù hợp khi yêu cầu đã rõ, ít đổi và nhóm có kinh nghiệm. Nhược điểm là khó thay đổi và lỗi lộ ra muộn. Spiral đi theo từng vòng, mỗi vòng gồm xác định mục tiêu, xử lý rủi ro, phát triển và kiểm thử, lập kế hoạch vòng sau. Rủi ro quyết định công sức và mức chi tiết, nên Spiral hợp với dự án rất lớn, rủi ro cao. Nhược điểm là phức tạp và tốn chi phí quản lý.' }] },

{ id: 'oo', cd: 'uml', ten: 'Mô hình hướng đối tượng', nguon: 'Ch02_Mô hình OO, Ch02-03 bản tóm tắt', muc: 'Vừa',
html: () => `
<h3>1. Đối tượng</h3>
<p>Đối tượng là một thực thể, khái niệm trong lời giải phần mềm, có <b>trạng thái</b> (dữ liệu) và <b>hành vi</b> (thao tác). Ví dụ van nước: dữ liệu là số sê-ri, dung tích, đang mở hay đóng; thao tác là mở, đóng, chỉnh lưu lượng. <b>Lớp</b> là bản thiết kế, <b>đối tượng</b> là thể hiện (instance) của lớp.</p>
<h3>2. Năm khái niệm nền tảng</h3>
${bang(['Khái niệm', 'Hiểu ngắn gọn', 'Câu hỏi để nhớ'], [
['<b>Trừu tượng hóa</b> (Abstraction)', 'Chỉ giữ những gì cần cho use case, bỏ chi tiết thừa', 'Cần biết gì về nó?'],
['<b>Đóng gói</b> (Encapsulation)', 'Gói dữ liệu cùng phương thức, che dữ liệu bên trong (private), lộ giao diện (public)', 'Che giấu gì?'],
['<b>Thừa kế</b> (Inheritance)', 'Tạo kiểu mới chuyên biệt hơn từ kiểu tổng quát', 'Là một loại của cái gì?'],
['<b>Thông điệp</b> (Message)', 'Tín hiệu từ đối tượng này yêu cầu đối tượng kia thực thi một phương thức', 'Nhờ ai làm gì?'],
['<b>Đa hình</b> (Polymorphism)', 'Cùng một thông điệp, mỗi đối tượng phản ứng theo cách riêng. Ví dụ "đóng" với van, tệp, tài khoản', 'Cùng lệnh, khác cách làm?']])}
<h3>3. SOLID</h3>
${bang(['Chữ', 'Nguyên lý', 'Nghĩa'], [['S', 'Single responsibility', 'Mỗi lớp một trách nhiệm'], ['O', 'Open-closed', 'Mở để mở rộng, đóng với sửa đổi'], ['L', 'Liskov substitution', 'Lớp con thay được lớp cha mà không hỏng'], ['I', 'Interface segregation', 'Tách giao diện nhỏ, không ép dùng thứ không cần'], ['D', 'Dependency inversion', 'Phụ thuộc vào trừu tượng, không vào chi tiết']])}
<h3>4. Hướng cấu trúc và hướng đối tượng</h3>
${bang(['', 'Hướng cấu trúc', 'Hướng đối tượng'], [['Trọng tâm', 'Thủ tục và dữ liệu tách rời, dữ liệu chảy qua các tiến trình', 'Đối tượng gói cả trạng thái và hành vi'], ['Quy trình thường dùng', 'Waterfall, một lượt dài', 'Unified Process, nhiều vòng ngắn'], ['Mô hình thiết kế', 'Tạo từ rất sớm, xa lúc cài đặt', 'Gần với cài đặt'], ['Hệ quả', 'Phải giữ dữ liệu và thuật toán khớp nhau', 'Mã dễ tái sử dụng, ít đổ vỡ']])}
<h3>5. Lợi ích của công nghệ đối tượng</h3>
${ds('Phản ánh sát thực thể ngoài đời', 'Khuyến khích tái sử dụng kiến trúc, thiết kế, mã', 'Cách trao đổi chung cho cả bên nghiệp vụ và kỹ thuật', 'Dễ mở rộng, thay đổi', 'Hợp với hệ thống lớn, phức tạp')}
${loi(ds('Lẫn đóng gói với trừu tượng hóa: đóng gói là che giấu bên trong, trừu tượng hóa là chọn điều cần quan tâm.', 'Cho rằng thông điệp thuộc về bên gửi. Phương thức nằm ở đối tượng <b>nhận</b>.'))}`,
nhanh: ['Đối tượng = trạng thái + hành vi. Lớp là khuôn, đối tượng là thể hiện.', 'Trừu tượng hóa: chọn điều cần. Đóng gói: che điều bên trong.', 'Đa hình: một thông điệp, nhiều cách phản ứng.', 'SOLID: một trách nhiệm, mở/đóng, thay thế, tách giao diện, đảo phụ thuộc.', 'Phương thức thuộc lớp của đối tượng nhận thông điệp.'],
viet: [{ q: 'Trình bày đóng gói, thừa kế, đa hình. Mỗi khái niệm cho một ví dụ.', y: ['Đóng gói: gói dữ liệu với phương thức, che dữ liệu', 'Thừa kế: lớp con nhận đặc tính lớp cha', 'Đa hình: cùng thông điệp, phản ứng khác nhau', 'Có ví dụ cho từng khái niệm'], mau: 'Đóng gói là gói dữ liệu cùng các phương thức xử lý nó và che dữ liệu bên trong, ví dụ số dư tài khoản để private, chỉ đổi qua rutTien() và napTien(). Thừa kế là tạo lớp chuyên biệt từ lớp tổng quát, ví dụ TaiKhoanTietKiem thừa kế TaiKhoan. Đa hình là gửi cùng một thông điệp nhưng mỗi đối tượng thực hiện theo cách riêng, ví dụ tinhLai() ở tài khoản tiết kiệm và tài khoản thanh toán cho kết quả khác nhau.' }] },

{ id: 'uml', cd: 'uml', ten: 'OOAD và ngôn ngữ UML', nguon: 'Ch03_OOP UML, Ch02-03 bản đầy đủ', muc: 'Vừa',
html: () => `
<h3>1. OOA, OOD, OOP</h3>
${G({ a: ['act', 75, 30, 'Miền bài toán', 120], b: ['act', 235, 30, 'OO Analysis', 120], c: ['act', 395, 30, 'OO Design', 120], d: ['act', 545, 30, 'OOP', 90] }, ['a>b', 'b>c', 'c>d'], 'Từ bài toán đến phần mềm')}
${ds('<b>Phân tích (OOA)</b>: tìm và mô tả đối tượng, khái niệm trong <b>miền bài toán</b>. Trả lời "cần hiểu cái gì".', '<b>Thiết kế (OOD)</b>: chi tiết hóa đối tượng phần mềm và cách chúng tương tác để đáp ứng yêu cầu.', '<b>Lập trình (OOP)</b>: hiện thực bằng ngôn ngữ, thư viện, CSDL.')}
<h3>2. Năm phẩm chất của hệ thống hướng đối tượng</h3>
${bang(['Phẩm chất', 'Nghĩa'], [['Reusability', 'Dùng lại thành phần ở nhiều dự án'], ['Reliability', 'Thành phần tách biệt, ổn định dần qua sử dụng'], ['Robustness', 'Chạy đúng trong nhiều điều kiện, hỏng một cách êm ngoài phạm vi đó'], ['Extensibility', 'Thêm tính năng mà không đụng mã cũ'], ['Maintainability', 'Dễ sửa lỗi, cải thiện, thích nghi, không gây hiệu ứng lan']])}
<h3>3. Mô hình hóa</h3>
<p>Mô hình là <b>sự đơn giản hóa thực tế</b>. Bốn mục đích: <b>nhìn thấy</b> hệ thống, <b>đặc tả</b> cấu trúc và hành vi, <b>hướng dẫn</b> xây dựng, <b>ghi lại</b> quyết định.</p>
<p>Bốn nguyên tắc: (1) chọn mô hình nào ảnh hưởng sâu tới cách giải; (2) mỗi mô hình có thể ở nhiều mức chi tiết; (3) mô hình tốt gắn với thực tế; (4) <b>không một mô hình nào là đủ</b>.</p>
<h3>4. UML là gì</h3>
<p>UML (Unified Modeling Language) là ngôn ngữ mô hình hóa hợp nhất, do "ba người bạn" Booch, Rumbaugh, Jacobson khởi xướng, OMG công nhận UML 1.1 làm chuẩn ngày 14/11/1997. Các bản sau: 1.2 và 1.3 (1998), 1.4 (2001), 2.0 (2003), 2.5.1 (12/2017).</p>
<h3>5. Phân loại biểu đồ</h3>
${bang(['Cấu trúc (tĩnh)', 'Hành vi (động)'], [['Lớp, Đối tượng, Gói, Thành phần, Triển khai (bố trí), Cấu trúc đa hợp, Profile', 'Use case, Hoạt động, Máy trạng thái, và nhóm <b>tương tác</b>: Tuần tự, Giao tiếp, Thời khắc, Bao quát tương tác']])}
<h3>6. Chọn biểu đồ theo câu hỏi</h3>
${bang(['Câu hỏi', 'Biểu đồ'], [['Ai dùng hệ thống, để làm gì?', 'Use case'], ['Quy trình đi qua bước nào, rẽ nhánh, lặp, song song?', 'Hoạt động'], ['Có lớp nào, thuộc tính, quan hệ gì?', 'Lớp'], ['Tại một thời điểm có những đối tượng nào?', 'Đối tượng'], ['Đối tượng gửi thông điệp theo thứ tự nào?', 'Tuần tự'], ['Ai trao đổi với ai (nhấn vào liên kết)?', 'Giao tiếp'], ['Một đối tượng đổi trạng thái ra sao theo sự kiện?', 'Máy trạng thái'], ['Phần mềm đặt trên máy, thiết bị nào?', 'Triển khai']])}
<h3>7. Góc nhìn 4+1 (Philippe Kruchten)</h3>
${G({ l: ['act', 100, 35, 'Logical\nchức năng, từ vựng', 150], d: ['act', 380, 35, 'Development\ntổ chức phần mềm', 150], u: ['uc', 240, 100, 'Use Case view', 130], p: ['act', 100, 165, 'Process\nhiệu năng, đồng thời', 150], y: ['act', 380, 165, 'Physical\ntriển khai, topology', 150] }, ['l-u', 'd-u', 'p-u', 'y-u'], 'Use case view kết nối bốn góc nhìn còn lại')}
${loi(ds('UML <b>không phải</b> quy trình phát triển và không thay thế SDLC.', 'Không cần dùng tất cả biểu đồ, cũng không cần mọi lớp đủ thuộc tính và phương thức.', 'Xếp nhầm Use case vào nhóm cấu trúc. Nó thuộc nhóm <b>hành vi</b>.'))}`,
nhanh: ['OOA tìm khái niệm miền bài toán; OOD định nghĩa đối tượng phần mềm và tương tác.', 'Mô hình là sự đơn giản hóa thực tế, không có mô hình duy nhất đủ.', 'UML là ngôn ngữ, không phải quy trình.', 'Cấu trúc: lớp, đối tượng, gói, thành phần, triển khai. Hành vi: use case, hoạt động, trạng thái, tương tác.', '4+1: Logical, Development, Process, Physical + Use case.'],
viet: [{ q: 'UML là gì? Phân biệt biểu đồ cấu trúc và biểu đồ hành vi, mỗi loại hai ví dụ.', y: ['UML là ngôn ngữ mô hình hóa hợp nhất, không phải quy trình', 'Cấu trúc mô tả phần tĩnh', 'Hành vi mô tả phần động', 'Mỗi nhóm hai ví dụ đúng'], mau: 'UML là ngôn ngữ mô hình hóa hợp nhất, dùng ký hiệu chuẩn để hình dung, đặc tả, xây dựng và ghi lại thiết kế. UML không phải quy trình phát triển. Biểu đồ cấu trúc mô tả phần tĩnh như các lớp và quan hệ, ví dụ biểu đồ lớp, biểu đồ đối tượng. Biểu đồ hành vi mô tả phần động như luồng xử lý và tương tác, ví dụ biểu đồ hoạt động, biểu đồ tuần tự.' }] },

{ id: 'qlda', cd: 'yc', ten: 'Quản lý dự án và tính khả thi', nguon: 'Ch04_PrjManagement', muc: 'Thấp',
html: () => `
<h3>1. Quản lý dự án</h3>
<p>Lập kế hoạch và kiểm soát việc phát triển hệ thống trong <b>thời gian</b> định trước, <b>chi phí</b> thấp nhất, đúng <b>chức năng</b>. Ba yếu tố thời gian, chi phí, chức năng kéo nhau: đổi một cái sẽ ảnh hưởng hai cái còn lại.</p>
<h3>2. System request</h3>
<p>Tài liệu nêu lý do kinh doanh để xây hệ thống và giá trị mong đợi. Nó khởi động pha Inception. Gồm 5 phần:</p>
${bang(['Phần', 'Nội dung'], [['Project sponsor', 'Người thấy rõ nhu cầu kinh doanh và muốn hệ thống thành công'], ['Business need', 'Lý do thúc đẩy dự án'], ['Business requirements', 'Năng lực nghiệp vụ hệ thống phải có'], ['Business value', 'Lợi ích tổ chức kỳ vọng'], ['Special issues', 'Thông tin khác cần xét, ví dụ hạn chót, ràng buộc']])}
<p>Hội đồng phê duyệt có thể <b>duyệt</b>, <b>từ chối</b>, hoặc <b>hoãn</b> đến khi có thêm thông tin.</p>
<h3>3. Phân tích khả thi: ba câu hỏi</h3>
${bang(['Loại', 'Câu hỏi', 'Xét gì'], [
['<b>Kỹ thuật</b>', 'Can we build it?', 'Độ quen với nghiệp vụ, độ quen với công nghệ, quy mô dự án, khả năng tương thích'],
['<b>Kinh tế</b>', 'Should we build it?', 'Chi phí phát triển, chi phí vận hành, lợi ích hữu hình và vô hình'],
['<b>Tổ chức</b>', 'If we build it, will they come?', 'Phù hợp chiến lược, người bảo trợ (champion), lãnh đạo, người dùng, các bên liên quan']])}
<h3>4. Phân tích chi phí và lợi ích</h3>
${so('Nhận diện chi phí và lợi ích', 'Gán giá trị', 'Xác định dòng tiền (thường 3 đến 5 năm)', 'Tính NPV (giá trị hiện tại ròng)', 'Tính ROI', 'Tìm điểm hòa vốn', 'Vẽ đồ thị hòa vốn')}
<div class="cong-thuc">PV = Giá trị / (1 + r)<sup>n</sup><br>NPV = Tổng PV lợi ích − Tổng PV chi phí<br>ROI = (Tổng lợi ích − Tổng chi phí) / Tổng chi phí<br>Hòa vốn = số năm NPV lũy kế còn âm + (NPV năm đó − NPV lũy kế năm đó) / NPV năm đó</div>
<p>Ví dụ trong slide: NPV = 3.204.752 − 2.575.331 = 629.421; ROI = 629.421 / 2.575.331 = 24,44%; hòa vốn = 3 + (450.019 − 166.026) / 450.019 = 3,63 năm.</p>
${bang(['Chi phí phát triển (một lần)', 'Chi phí vận hành (lặp lại)', 'Lợi ích hữu hình', 'Lợi ích vô hình'], [['Lương nhóm phát triển, tư vấn, phần cứng, chuyển đổi dữ liệu', 'Nâng cấp, phí bản quyền, sửa chữa, lương vận hành, đào tạo người dùng', 'Tăng doanh số, giảm nhân sự, giảm tồn kho', 'Tăng nhận diện thương hiệu, dịch vụ tốt hơn, sản phẩm chất lượng hơn']])}
<h3>5. Công cụ quản lý</h3>
${bang(['Công cụ', 'Dùng để'], [['WBS', 'Chia công việc thành các mức, có thời lượng, phụ thuộc, trạng thái'], ['Gantt', 'Thanh ngang theo lịch, dễ xem tiến độ'], ['PERT / sơ đồ mạng', 'Nút và mũi tên, dễ xem phụ thuộc và đường găng'], ['Use-case points', 'Ước lượng công sức'], ['Timeboxing', 'Cố định hạn giao, <b>cắt bớt chức năng</b> nếu cần'], ['CASE tool', 'Tự động hóa một phần quá trình phát triển']])}
<p><b>Scope creep</b>: yêu cầu mới bị thêm vào sau khi phạm vi đã chốt.</p>
${loi(ds('Lẫn chi phí phát triển (một lần) với chi phí vận hành (lặp lại).', 'Timeboxing là giữ hạn và giảm chức năng, không phải dời hạn.'))}`,
nhanh: ['System request 5 phần: sponsor, need, requirements, value, special issues.', 'Khả thi: kỹ thuật (làm được không), kinh tế (có nên không), tổ chức (có được dùng không).', 'NPV = PV lợi ích − PV chi phí. ROI = lợi ích ròng / chi phí.', 'Gantt xem lịch, PERT xem phụ thuộc.', 'Scope creep: phình phạm vi. Timeboxing: giữ hạn, bớt chức năng.'],
viet: [{ q: 'Nêu ba khía cạnh của phân tích khả thi và câu hỏi chính của mỗi khía cạnh.', y: ['Khả thi kỹ thuật: có xây được không', 'Khả thi kinh tế: có nên xây không', 'Khả thi tổ chức: có được chấp nhận không', 'Mỗi khía cạnh một yếu tố xem xét'], mau: 'Khả thi kỹ thuật trả lời có xây được không, xét độ quen với nghiệp vụ, công nghệ, quy mô và khả năng tương thích. Khả thi kinh tế trả lời có nên xây không, xét chi phí phát triển, vận hành và lợi ích qua NPV, ROI, điểm hòa vốn. Khả thi tổ chức trả lời hệ thống có được người dùng chấp nhận không, xét sự phù hợp chiến lược, người bảo trợ, lãnh đạo và người dùng.' }] },

{ id: 'yc', cd: 'yc', ten: 'Thu thập và xác định yêu cầu', nguon: 'Ch05_RequiDeter', muc: 'Vừa',
html: () => `
<h3>1. Yêu cầu là gì</h3>
<p>Là phát biểu về <b>việc hệ thống phải làm</b> hoặc <b>đặc tính hệ thống phải có</b>. Ở pha phân tích, yêu cầu viết theo góc nhìn nghiệp vụ, tập trung vào "cái gì" (business requirements). Ở pha thiết kế, viết theo góc nhìn người phát triển (system requirements).</p>
<h3>2. Chức năng và phi chức năng</h3>
${bang(['', 'Chức năng', 'Phi chức năng'], [['Nói về', 'Tiến trình hệ thống thực hiện, thông tin cần lưu', 'Đặc tính về hành vi, chất lượng'], ['Nhóm', 'Theo quy trình nghiệp vụ', '<b>Vận hành</b>, <b>hiệu năng</b>, <b>bảo mật</b>, <b>văn hóa và chính trị</b>'], ['Ví dụ', 'Bệnh nhân đặt lịch hẹn mới', 'Lưu lịch hẹn trong 2 giây; chỉ quản lý được xuất lịch']])}
${vang('<p>Yêu cầu phi chức năng tốt phải <b>đo được</b>: có con số, điều kiện và cách kiểm. "Hệ thống phải nhanh" là chưa đạt. "Với 100 người dùng cùng lúc, 95% lượt tra phản hồi trong 2 giây" là đạt.</p>')}
<h3>3. Các bước lập Requirements definition</h3>
${so('Xác định loại yêu cầu cần thu thập', 'Thu thập thông tin bằng nhiều kỹ thuật', 'Liệt kê yêu cầu nghiệp vụ', 'Kiểm tra, sửa, hoàn thiện', 'Xếp ưu tiên cùng nhóm dự án và người dùng')}
<p>Quá trình này lặp và tiến hóa. Yêu cầu có thật nhưng ngoài phạm vi thì đưa vào danh sách tương lai, ưu tiên thấp.</p>
<h3>4. Chiến lược phân tích yêu cầu</h3>
${bang(['Chiến lược', 'Cách làm', 'Đặc điểm'], [
['<b>Problem analysis</b>', 'Hỏi người dùng về vấn đề của hệ thống hiện tại (as-is) và cách giải ở hệ thống mới (to-be)', 'Cải tiến nhỏ'],
['<b>Root cause analysis</b>', 'Liệt kê vấn đề, xếp ưu tiên, tìm nguyên nhân gốc', 'Tập trung vào vấn đề, không nhảy sang giải pháp'],
['<b>Duration analysis</b>', 'Đo tổng thời gian quy trình rồi so với tổng thời gian các bước', 'Chênh 10 đến 100 lần là quy trình đang rời rạc'],
['<b>Activity-based costing</b>', 'Tính chi phí từng bước', 'Tập trung cải tiến bước tốn nhất'],
['Khác', 'Informal benchmarking, outcome analysis, technology analysis, activity elimination', 'Tham khảo nơi khác, nghĩ theo kết quả, theo công nghệ, thử bỏ từng bước']])}
<h3>5. Kỹ thuật thu thập yêu cầu (bảng rất hay hỏi)</h3>
${bang(['Tiêu chí', 'Phỏng vấn', 'JAD', 'Bảng hỏi', 'Phân tích tài liệu', 'Quan sát'], [
['Loại thông tin', 'As-is, cải tiến, to-be', 'As-is, cải tiến, to-be', 'As-is, cải tiến', 'As-is', 'As-is'],
['Độ sâu', '<b>Cao</b>', '<b>Cao</b>', 'Trung bình', 'Thấp', 'Thấp'],
['Độ rộng', 'Thấp', 'Trung bình', '<b>Cao</b>', '<b>Cao</b>', 'Thấp'],
['Tích hợp', 'Thấp', '<b>Cao</b>', 'Thấp', 'Thấp', 'Thấp'],
['Người dùng tham gia', 'Trung bình', '<b>Cao</b>', 'Thấp', 'Thấp', 'Thấp'],
['Chi phí', 'Trung bình', 'Thấp đến trung bình', 'Thấp', 'Thấp', 'Thấp đến trung bình']])}
${vang('<p>Cần <b>sâu</b>: phỏng vấn hoặc JAD. Cần <b>rộng, rẻ</b>: bảng hỏi. Cần <b>thống nhất nhiều bên</b>: JAD. Muốn biết <b>thực tế đang làm</b>: quan sát.</p>')}
<h3>6. System proposal</h3>
<p>Tài liệu cuối pha phân tích, gộp: tóm tắt điều hành (không quá một trang), system request, workplan, phân tích khả thi, requirements definition, mô hình chức năng, mô hình cấu trúc, mô hình hành vi, phụ lục.</p>
${loi(ds('Viết yêu cầu nghiệp vụ mà áp luôn giải pháp như "tạo bảng Booking", "dùng REST API".', 'Coi "chỉ quản lý được xem báo cáo" là chức năng. Đây là yêu cầu bảo mật, thuộc phi chức năng.'))}`,
nhanh: ['Chức năng: hệ thống làm gì. Phi chức năng: vận hành, hiệu năng, bảo mật, văn hóa-chính trị.', 'Phi chức năng tốt là đo được.', 'JAD: sâu, tích hợp cao, người dùng tham gia nhiều. Bảng hỏi: rộng, rẻ.', 'Quan sát và phân tích tài liệu chỉ cho biết as-is.', 'Root cause: tìm nguyên nhân gốc, chưa bàn giải pháp.', 'System proposal là đầu ra cuối của phân tích.'],
viet: [{ q: 'Phân biệt yêu cầu chức năng và phi chức năng. Cho hai ví dụ mỗi loại với hệ thống thư viện.', y: ['Chức năng: tiến trình, thông tin hệ thống phải có', 'Phi chức năng: đặc tính chất lượng', 'Kể nhóm vận hành, hiệu năng, bảo mật, văn hóa-chính trị', 'Ví dụ phi chức năng có số đo'], mau: 'Yêu cầu chức năng nói hệ thống phải thực hiện tiến trình nào và lưu thông tin gì, ví dụ độc giả tìm sách theo tên, thủ thư lập phiếu mượn. Yêu cầu phi chức năng nói đặc tính hệ thống phải có, gồm vận hành, hiệu năng, bảo mật, văn hóa và chính trị, ví dụ 95% lượt tìm sách trả kết quả trong 2 giây, chỉ thủ thư đăng nhập mới được sửa phiếu mượn.' }] },

{ id: 'uc', cd: 'uc', ten: 'Biểu đồ Use Case', nguon: 'Ch06_Functional Modeling, 01_UseCaseDiagram', muc: 'Rất cao',
html: () => `
<h3>1. Ba câu hỏi mà biểu đồ trả lời</h3>
<p>Đang mô tả cái gì? (hệ thống). Ai tương tác? (tác nhân). Tác nhân làm được gì? (use case). Biểu đồ cho cái nhìn tổng quan từ bên ngoài, <b>không</b> mô tả trình tự các bước.</p>
${G({ s: ['sys', 330, 135, 'Hệ thống quản lý sinh viên', 270, 250], a: ['actor', 70, 120, 'Giảng viên'], x: ['uc', 330, 75, 'Tra cứu dữ liệu SV', 170], y: ['uc', 330, 140, 'Cấp chứng chỉ', 150], z: ['uc', 330, 205, 'Thông báo lịch thi', 160] }, ['a-x', 'a-y', 'a-z'], 'Khung là ranh giới hệ thống, tác nhân nằm ngoài khung')}
<h3>2. Tác nhân (actor)</h3>
${ds('Là một <b>vai trò</b>, không phải một cá nhân cụ thể. Một người có thể đóng nhiều vai.', 'Có thể là người hoặc <b>không phải người</b>: máy chủ email, cổng thanh toán, hệ thống khác.', 'Luôn nằm <b>ngoài</b> ranh giới hệ thống.', 'Mỗi tác nhân nối với <b>ít nhất một</b> use case.')}
${bang(['Phân loại', 'Nghĩa'], [['Chính / Phụ', 'Chính: hưởng lợi trực tiếp. Phụ: không hưởng lợi trực tiếp'], ['Chủ động / Bị động', 'Chủ động: khởi tạo use case. Bị động: cung cấp chức năng để use case chạy']])}
<p><b>Cách tìm tác nhân</b>: Ai dùng các use case chính? Ai cần hệ thống hỗ trợ trong việc hằng ngày? Ai quản trị? Hệ thống phải giao tiếp với thiết bị, phần mềm nào? Ai quan tâm kết quả?</p>
<h3>3. Quan hệ tác nhân và use case</h3>
<p>Đường nét liền, luôn là hai ngôi, có thể ghi bội số.</p>
${vang('<p>Hai tác nhân <b>cùng nối</b> vào một use case nghĩa là <b>cần CẢ HAI</b> cùng tham gia. Muốn nói "người này <b>hoặc</b> người kia" thì tạo tác nhân cha rồi nối tác nhân cha với use case.</p>')}
<div class="doi">${G({ a: ['actor', 50, 50, 'Bố'], b: ['actor', 50, 165, 'Mẹ'], u: ['uc', 200, 110, 'Nấu ăn', 110] }, ['a-u', 'b-u'], 'Bố VÀ mẹ cùng nấu')}${G({ p: ['actor', 160, 50, 'Phụ huynh'], a: ['actor', 60, 185, 'Bố'], b: ['actor', 250, 185, 'Mẹ'], u: ['uc', 320, 45, 'Mua rau', 110] }, ['a^p', 'b^p', 'p-u'], 'Bố HOẶC mẹ đi mua')}</div>
<h3>4. Quan hệ giữa các use case</h3>
${bang(['', '«include»', '«extend»', 'Tổng quát hóa'], [
['Nghĩa', 'Hành vi <b>luôn luôn</b> được chèn vào', 'Hành vi <b>có thể</b> được chèn, tùy điều kiện', 'Use case con là một dạng của use case cha'],
['Chiều mũi tên', 'Từ use case <b>gốc</b> → use case được gộp', 'Từ use case <b>mở rộng</b> → use case gốc', 'Từ con → cha, tam giác rỗng'],
['Nét', 'Đứt, đầu mũi tên mở', 'Đứt, đầu mũi tên mở', 'Liền'],
['Dấu hiệu trong đề', 'luôn, bắt buộc, mỗi lần đều', 'nếu, khi, đôi khi, có thể, tùy chọn', 'là một loại, gồm các hình thức']])}
<div class="doi">${G({ a: ['uc', 75, 40, 'Mua vé', 110], b: ['uc', 285, 40, 'In vé', 110] }, ['a~>b:«include»'], 'Mua vé LUÔN kéo theo In vé')}${G({ a: ['uc', 75, 40, 'Áp dụng mã giảm giá', 140], b: ['uc', 310, 40, 'Mua vé', 110] }, ['a~>b:«extend»'], 'Có mã hợp lệ thì mới áp dụng')}</div>
${vang('<p>Đọc theo mũi tên: "A <b>include</b> B" là A gộp B, A cần B. "A <b>extend</b> B" là A mở rộng B, B vẫn chạy được khi không có A. Mẹo: mũi tên luôn chỉ vào thứ <b>không biết</b> về thứ kia.</p>')}
<p><b>Extension point</b> là vị trí trong use case gốc nơi phần mở rộng được chèn. <b>Điều kiện</b> ghi trong ghi chú gắn vào quan hệ extend. Use case gắn nhãn {abstract} không chạy trực tiếp được.</p>
<h3>5. Tổng quát hóa tác nhân</h3>
<p>Tác nhân con làm được mọi việc của tác nhân cha, cộng thêm việc riêng. Ví dụ "Hành khách thành viên" thừa kế "Hành khách" nên cũng mua được vé.</p>
<h3>6. Các bước vẽ</h3>
${so('Đọc yêu cầu, gạch chân danh từ chỉ người hoặc hệ thống ngoài (tác nhân) và cụm động từ chỉ mục tiêu (use case)', 'Vẽ khung hệ thống, ghi tên', 'Đặt use case trong khung, tên bắt đầu bằng <b>động từ</b>', 'Đặt tác nhân ngoài khung, nối nét liền', 'Tìm phần luôn dùng chung (include), phần có điều kiện (extend), quan hệ thừa kế', 'Soát lại: tác nhân nào cũng có use case, chiều mũi tên đúng')}
<h3>7. Đặc tả use case</h3>
${bang(['Thành phần', 'Ví dụ: Đặt giảng đường'], [['Tên, mô tả ngắn', 'Nhân viên đặt một giảng đường cho sự kiện'], ['Tiền điều kiện', 'Nhân viên có quyền đặt'], ['Hậu điều kiện', 'Một giảng đường đã được đặt'], ['Tình huống lỗi', 'Không còn giảng đường trống'], ['Kích hoạt (trigger)', 'Nhân viên cần giảng đường. Trigger <b>external</b> (từ bên ngoài) hoặc <b>temporal</b> (theo thời gian)'], ['Luồng chính', '1. Đăng nhập. 2. Chọn giảng đường. 3. Chọn ngày. 4. Hệ thống xác nhận còn trống. 5. Nhân viên xác nhận'], ['Luồng thay thế', '4\'. Không trống. 5\'. Hệ thống đề xuất phòng khác. 6\'. Nhân viên chọn phòng đó']])}
${bang(['Phân loại', 'Nghĩa'], [['Overview / Detail', 'Tổng quan, tạo sớm / Đầy đủ thông tin'], ['Essential / Real', 'Chỉ điều cốt lõi, độc lập cài đặt / Chi tiết cách dùng hệ thống sau khi cài đặt']])}
<p>Viết từng bước theo dạng <b>SVDPI</b>: chủ ngữ, động từ, tân ngữ trực tiếp, giới từ, tân ngữ gián tiếp. Cùng một mức trừu tượng, nhìn từ người quan sát độc lập. Quá dài thì tách (nguyên tắc KISS).</p>
${loi(ds('Vẽ use case nối tiếp nhau như quy trình.', 'Đặt tác nhân bên trong khung hệ thống.', 'Nối hai tác nhân vào một use case trong khi ý là "hoặc".', 'Xé nhỏ từng bước thành use case riêng, ví dụ "Nhập mật khẩu".', 'Quá nhiều use case cùng mục tiêu (tạo, sửa, xóa sinh viên). Nên gộp thành "Quản lý sinh viên".', 'Ngược chiều mũi tên extend.'))}`,
nhanh: ['include: LUÔN, mũi tên từ gốc đến phần được gộp.', 'extend: CÓ THỂ, mũi tên từ phần mở rộng về gốc.', 'Tác nhân là vai trò, có thể là hệ thống ngoài, nằm ngoài khung.', 'Hai tác nhân cùng nối một use case nghĩa là VÀ. Muốn HOẶC thì dùng tác nhân cha.', 'Con → cha, tam giác rỗng. Con thừa kế mọi liên kết của cha.', 'Use case không mô tả trình tự.', 'Tên use case là động từ + tân ngữ.', 'Trigger: external hoặc temporal.'],
viet: [{ q: 'Phân biệt «include» và «extend»: ý nghĩa, chiều mũi tên, ví dụ.', y: ['include: luôn thực hiện, bắt buộc', 'include: mũi tên từ use case gốc đến use case được gộp', 'extend: chỉ khi thỏa điều kiện', 'extend: mũi tên từ use case mở rộng đến use case gốc', 'Mỗi loại một ví dụ'], mau: '«include» nghĩa là hành vi của use case được gộp luôn được chèn vào use case gốc, use case gốc cần nó mới hoàn thành. Mũi tên nét đứt đi từ use case gốc đến use case được gộp, ví dụ Mua vé include In vé. «extend» nghĩa là hành vi mở rộng chỉ được chèn khi thỏa điều kiện, use case gốc vẫn chạy được khi không có nó. Mũi tên nét đứt đi từ use case mở rộng về use case gốc, ví dụ Áp dụng mã giảm giá extend Mua vé khi khách có mã hợp lệ.' },
{ q: 'Viết khung bài giải thích một biểu đồ use case bất kỳ (dạng câu 1 tự luận).', y: ['Tên và mục đích biểu đồ', 'Liệt kê tác nhân và use case', 'Quan hệ tác nhân với use case', 'Quan hệ include, extend, thừa kế', 'Diễn giải: ai làm được gì, như thế nào'], mau: '(1) Đây là biểu đồ use case của hệ thống X, mô tả các chức năng hệ thống cung cấp và ai sử dụng chúng, nhìn từ bên ngoài. (2) Tác nhân gồm A, B, C; use case gồm U1, U2, U3, nằm trong khung hệ thống. (3) A nối với U1, U2; B nối với U3. (4) U1 include U2 nghĩa là mỗi lần U1 chạy đều có U2; U3 extend U1 nghĩa là U3 chỉ xảy ra khi có điều kiện; B thừa kế A nên làm được mọi việc của A. (5) Diễn giải: A muốn làm gì thì dùng U1, hệ thống luôn thực hiện U2; nếu có điều kiện thì thêm U3.' }] },

{ id: 'ad', cd: 'ad', ten: 'Biểu đồ hoạt động (Activity)', nguon: 'Ch06_Functional Modeling, 05_ActivityDiagram', muc: 'Rất cao',
html: () => `
<h3>1. Dùng để làm gì</h3>
<p>Mô tả <b>luồng xử lý</b>: các bước, rẽ nhánh, lặp, song song. Dùng cho quy trình nghiệp vụ, cho luồng của một use case hoặc của một thao tác.</p>
<h3>2. Bảng ký hiệu</h3>
${bang(['Ký hiệu', 'Tên', 'Ý nghĩa'], [
[G({ a: ['init', 15, 15] }, []), 'Initial node', 'Bắt đầu, phát token ra mọi cạnh đi ra'],
[G({ a: ['final', 15, 15] }, []), 'Activity final', 'Kết thúc <b>toàn bộ</b> hoạt động, hủy mọi luồng khác'],
[G({ a: ['flow', 15, 15] }, []), 'Flow final', 'Chỉ kết thúc <b>một luồng</b>, luồng khác vẫn chạy'],
[G({ a: ['act', 50, 20, 'Hành động'] }, []), 'Action / Activity', 'Action là bước nguyên tử, activity có thể chia nhỏ'],
[G({ a: ['dec', 20, 18], x: ['txt', 0, 18, ' ', 2], y: ['txt', 95, 5, ' ', 2], z: ['txt', 95, 38, ' ', 2] }, ['x>a', 'a>y', 'a>z']), 'Decision', 'Một vào, nhiều ra, chỉ đi <b>một</b> nhánh theo guard [điều kiện]'],
[G({ a: ['dec', 55, 20], x: ['txt', 0, 5, ' ', 2], y: ['txt', 0, 38, ' ', 2], z: ['txt', 105, 20, ' ', 2] }, ['x>a', 'y>a', 'a>z']), 'Merge', 'Nhiều vào, một ra, <b>không chờ</b>, token nào tới cho qua luôn'],
[G({ a: ['bar', 40, 25, '', 6, 50], x: ['txt', 0, 25, ' ', 2], y: ['txt', 90, 10, ' ', 2], z: ['txt', 90, 40, ' ', 2] }, ['x>a', 'a>y', 'a>z']), 'Fork', 'Tách thành các luồng <b>song song</b>, nhân bản token'],
[G({ a: ['bar', 50, 25, '', 6, 50], x: ['txt', 0, 10, ' ', 2], y: ['txt', 0, 40, ' ', 2], z: ['txt', 95, 25, ' ', 2] }, ['x>a', 'y>a', 'a>z']), 'Join', '<b>Chờ đủ</b> mọi luồng rồi mới đi tiếp'],
[G({ a: ['obj', 50, 20, 'Đơn hàng\n[đã trả]'] }, []), 'Object node', 'Dữ liệu, đối tượng được chuyển giữa các bước'],
[G({ a: ['send', 60, 18, 'Gửi tín hiệu', 110, 30] }, []), 'Send signal', 'Gửi tín hiệu đi'],
[G({ a: ['recv', 60, 18, 'Chờ sự kiện', 110, 30] }, []), 'Accept event', 'Chờ nhận một sự kiện'],
[G({ a: ['time', 15, 18, ''] }, []), 'Accept time event', 'Chờ đến thời điểm hoặc hết khoảng thời gian']])}
<h3>3. Quy tắc token: chìa khóa của mọi câu "chuỗi nào xảy ra được"</h3>
${so('Initial node phát một token.', 'Hành động cần token ở <b>mọi</b> cạnh đi vào mới chạy; chạy xong phát token ra <b>mọi</b> cạnh đi ra.', 'Decision chuyển token sang <b>đúng một</b> nhánh.', 'Merge chuyển <b>từng</b> token đi ngay.', 'Fork nhân bản token. Join chờ đủ rồi gộp thành một.', 'Token <b>đầu tiên</b> chạm activity final là tất cả dừng.')}
<h3>4. Ba hình mẫu phải thuộc</h3>
${G({ i: ['init', 12, 60], a: ['act', 70, 60, 'A', 50], f: ['bar', 125, 60, '', 6, 100], b: ['act', 185, 30, 'B', 50], d: ['act', 265, 30, 'D', 50], c: ['act', 185, 92, 'C', 50], j: ['bar', 325, 60, '', 6, 100], e: ['final', 370, 60] }, ['i>a', 'a>f', 'f>b', 'b>d', 'f>c', 'd>j', 'c>j', 'j>e'], 'Mẫu 1: có join. Phải đủ B, C, D; B trước D; C chen ở đâu cũng được')}
<p>Chuỗi đúng: A→B→D→C, A→B→C→D, A→C→B→D. Chuỗi A→B→D là <b>sai</b> vì join còn chờ C.</p>
${G({ i: ['init', 12, 60], a: ['act', 70, 60, 'A', 50], f: ['bar', 125, 60, '', 6, 100], b: ['act', 185, 30, 'B', 50], c: ['act', 265, 30, 'C', 50], d: ['act', 185, 92, 'D', 50], e: ['final', 350, 60] }, ['i>a', 'a>f', 'f>b', 'b>c', 'f>d', 'c>e', 'd>e'], 'Mẫu 2: không join, đi thẳng vào activity final')}
<p>Nhánh nào xong trước là <b>kết thúc hết</b>. Chuỗi đúng: A→D, A→B→D, A→B→C. Chuỗi A→B→D→C là sai vì D xong đã dừng.</p>
${G({ i: ['init', 12, 60], a: ['act', 70, 60, 'A', 50], b: ['act', 165, 25, 'B', 50], c: ['act', 165, 95, 'C', 50], e: ['final', 235, 25], g: ['final', 235, 95] }, ['i>a', 'a>b', 'a>c', 'b>e', 'c>g'], 'Mẫu 3: hành động có hai cạnh ra, ngầm hiểu là fork')}
<p>Hai cạnh ra <b>không</b> có hình thoi thì là song song. Mỗi nhánh vào một activity final, nên nhánh xong trước dừng tất cả: A→B hoặc A→C.</p>
${vang(ds('Hình thoi là HOẶC. Thanh đậm là VÀ.', 'Tách bằng decision thì gộp bằng <b>merge</b>. Tách bằng fork thì gộp bằng <b>join</b>.', 'Fork rồi gộp bằng merge: bước sau chạy <b>nhiều lần</b> và chạy khi chưa đủ dữ liệu.', 'Decision rồi gộp bằng join: <b>treo mãi</b> vì một nhánh không bao giờ tới.', 'Guard phải loại trừ nhau và phủ hết trường hợp, dùng [else] cho chắc.'))}
<h3>5. Ví dụ hoàn chỉnh: xử lý đơn hàng (slide)</h3>
${G({ i: ['init', 220, 12], a: ['act', 220, 55, 'Nhận đơn', 110], f: ['bar', 220, 95, '', 230, 6], b: ['act', 130, 135, 'Chuẩn bị hàng', 120], c: ['act', 330, 135, 'Gửi hóa đơn', 110], d: ['dec', 130, 185], e: ['act', 65, 245, 'Giao nhanh', 105], g: ['act', 195, 245, 'Giao thường', 110], h: ['act', 330, 245, 'Nhận tiền', 110], m: ['dec', 130, 300], j: ['bar', 220, 340, '', 230, 6], k: ['act', 220, 380, 'Đóng đơn', 110], z: ['final', 220, 425] }, ['i>a', 'a>f', 'f>b', 'f>c', 'b>d', 'd>e@65,185:[ưu tiên]', 'd>g@195,185:[else]', 'e>m@65,300', 'g>m@195,300', 'c>h', 'm>j', 'h>j', 'j>k', 'k>z'])}
<h3>6. Các phần tử nâng cao</h3>
${bang(['Phần tử', 'Ý nghĩa'], [
['Partition / Swimlane', 'Chia theo người, bộ phận chịu trách nhiệm. <b>Không đổi</b> cách chạy'],
['Call behavior action', 'Hành động gọi một activity khác, ký hiệu cái cào'],
['Central buffer', 'Bộ nhớ tạm: đọc xong token bị xóa'],
['Data store', 'Bộ nhớ lâu dài: đọc ra là bản sao'],
['Trọng số cạnh (weight)', 'Số token tối thiểu để chạy, mặc định 1'],
['Exception handler', 'Lỗi xảy ra thì bộ xử lý <b>thay</b> hành động đó, sau đó đi tiếp bình thường'],
['Interruptible region', 'Sự kiện xảy ra thì hủy mọi thứ trong vùng, đi hướng khác, <b>không quay lại</b>']])}
<h3>7. Các bước vẽ</h3>
${so('Chọn quy trình, đặt tên', 'Liệt kê hành động (động từ)', 'Xác định thứ tự, điều kiện rẽ, chỗ lặp', 'Tìm việc có thể làm song song', 'Thêm đối tượng nếu cần', 'Vẽ: một điểm bắt đầu ở trên, điểm kết thúc ở dưới, ít đường cắt nhau')}
<p>Kiểm tra khớp với đặc tả use case: mỗi hành động có một sự kiện trong luồng, cùng thứ tự.</p>
${loi(ds('Đưa "trạng thái (state)" vào biểu đồ hoạt động. State thuộc biểu đồ máy trạng thái.', 'Nói activity final chỉ dừng một luồng. Đó là flow final.', 'Cho rằng merge chờ đủ hai nhánh.', 'Quên guard trên nhánh ra của decision.', 'Vẽ hành động "lỗ đen": có vào mà không có ra.'))}`,
nhanh: ['Decision/merge là HOẶC, fork/join là VÀ.', 'Join chờ đủ; merge không chờ.', 'Activity final dừng tất cả; flow final dừng một luồng.', 'Hành động có hai cạnh ra không qua hình thoi là song song.', 'Không có join mà đi thẳng activity final: nhánh xong trước là dừng hết.', 'Guard loại trừ nhau và phủ hết, dùng [else].', 'Swimlane chỉ chia trách nhiệm, không đổi cách chạy.', 'State không phải phần tử của biểu đồ hoạt động.'],
viet: [{ q: 'Phân biệt decision/merge với fork/join. Nếu dùng nhầm merge thay cho join sau fork thì sao?', y: ['Decision chọn một nhánh theo điều kiện', 'Merge gộp nhánh thay thế, không chờ', 'Fork tách luồng song song', 'Join chờ đủ mọi luồng', 'Dùng nhầm merge: bước sau chạy khi chưa đủ, có thể chạy hai lần'], mau: 'Decision chuyển luồng sang đúng một nhánh theo điều kiện, merge gộp các nhánh thay thế và cho token đi qua ngay, không chờ. Fork tách thành các luồng song song, join chờ đủ token ở mọi cạnh vào rồi mới đi tiếp. Nếu sau fork lại gộp bằng merge, token của nhánh xong trước đi qua ngay, bước tiếp theo chạy khi nhánh kia chưa xong, rồi lại được kích hoạt lần nữa khi token thứ hai tới.' },
{ q: 'Viết khung bài giải thích một biểu đồ hoạt động (dạng câu 2 tự luận).', y: ['Mục đích, điểm bắt đầu, điểm kết thúc', 'Luồng thành công, kể đủ từng hành động và điều kiện', 'Luồng thất bại hoặc thay thế', 'Nói rõ chỗ song song: fork, join', 'Chỉ ra vị trí sửa và vì sao'], mau: '(1) Biểu đồ mô tả quy trình X, bắt đầu ở nút tròn đặc trước hành động đầu tiên, có n nút kết thúc ứng với các kết quả. (2) Tình huống thành công: bắt đầu → A → kiểm tra điều kiện 1 đúng → B → điều kiện 2 đúng → C → fork, hai luồng D và E chạy song song, thứ tự tùy ý → join chờ cả hai → kết thúc. (3) Tình huống thất bại: tới điều kiện 2 thì sai → F → kết thúc. (4) Sửa: thêm hành động G vào nhánh sai, sau F và trước nút kết thúc, để mọi lần thất bại đều đi qua G.' }] },

{ id: 'cd', cd: 'cd', ten: 'Biểu đồ lớp và biểu đồ đối tượng', nguon: '02_StructureModeling', muc: 'Cao',
html: () => `
<h3>1. Lớp và đối tượng</h3>
<div class="doi">${G({ a: ['cls', 100, 60, 'SinhVien|- maSV: String;+ hoTen: String;/ tuoi: int|+ dangKy(m: Mon): boolean;_+ demSV(): int'] }, [], 'Lớp: tên, thuộc tính, thao tác')}${G({ a: ['obj', 90, 40, 'sv1 : SinhVien\nmaSV = "20231"\nhoTen = "Lan"'] }, [], 'Đối tượng: tên : Lớp, giá trị cụ thể')}</div>
<p>Biểu đồ đối tượng là <b>ảnh chụp</b> hệ thống tại một thời điểm, không ghi thao tác. Đối tượng có thể không tên, ghi <code>:SinhVien</code>.</p>
<h3>2. Phạm vi truy cập</h3>
${bang(['Ký hiệu', 'Tên', 'Ai truy cập được'], [['<b>+</b>', 'public', 'Mọi nơi'], ['<b>-</b>', 'private', 'Chỉ bên trong đối tượng'], ['<b>#</b>', 'protected', 'Lớp đó và lớp con'], ['<b>~</b>', 'package', 'Lớp cùng gói']])}
<h3>3. Cú pháp</h3>
<div class="cong-thuc">Thuộc tính: <b>phạm vi / tên : kiểu [bội số] = mặc định {tính chất}</b><br>Thao tác: <b>phạm vi tên(hướng tham số : kiểu) : kiểu trả về</b></div>
${ds('<b>/</b> là thuộc tính dẫn xuất, ví dụ /tuoi tính từ ngày sinh.', 'Gạch chân là thuộc tính, thao tác của <b>lớp</b> (static), dùng chung cho mọi đối tượng.', 'Tính chất: {readOnly}, {unique}, {ordered}. Set = không thứ tự, không trùng. List = có thứ tự, cho trùng.', 'Hướng tham số: in, out, inout.', 'Phương thức có thể không có tham số, không có kiểu trả về. Có thể lược kiểu ở bản phác thảo.')}
<h3>4. Bội số: cách đọc không bao giờ nhầm</h3>
${G({ a: ['cls', 70, 35, 'NguoiMuon', 110], b: ['cls', 380, 35, 'PhieuMuon', 110] }, ['a-b:1|lập|0..*'], 'Một người mượn có 0..* phiếu; một phiếu thuộc đúng 1 người')}
${vang('<p>Lấy <b>MỘT</b> đối tượng ở đầu này, hỏi nó gắn với bao nhiêu đối tượng ở đầu kia, rồi ghi số ở <b>đầu kia</b>. "Có thể chưa có" thì tối thiểu là 0. "Ít nhất một" là 1..*.</p>')}
<h3>5. Liên kết (association)</h3>
${ds('Mô tả quan hệ giữa <b>các thể hiện</b> của lớp.', 'Có thể có tên, chiều đọc, <b>vai trò</b> ở mỗi đầu, bội số, chiều duyệt (mũi tên mở), dấu × là không duyệt được.', '<b>xor</b>: gắn với B hoặc C, không cả hai.', '<b>Lớp liên kết</b>: chứa thuộc tính của mối quan hệ, cần khi quan hệ nhiều-nhiều, ví dụ số giờ của Nhân viên trong Dự án. Mặc định mỗi cặp chỉ có một.', 'Liên kết n ngôi nối ba lớp trở lên, không có chiều duyệt.')}
<h3>6. Kết tập, hợp thành, thừa kế</h3>
${bang(['', 'Kết tập (aggregation)', 'Hợp thành (composition)', 'Tổng quát hóa'], [
['Ký hiệu', 'Hình thoi <b>rỗng</b> ở phía tổng thể', 'Hình thoi <b>đặc</b> ở phía tổng thể', 'Tam giác rỗng ở phía cha'],
['Nghĩa', 'Bộ phận <b>tồn tại độc lập</b>', 'Xóa tổng thể thì <b>xóa luôn</b> bộ phận', 'Con là một loại của cha'],
['Bội số phía tổng thể', 'Có thể lớn hơn 1', '<b>Tối đa 1</b>', 'Không ghi'],
['Ví dụ', 'Lớp thí nghiệm và Sinh viên', 'Tòa nhà và Phòng', 'Nhân viên và Người']])}
${G({ a: ['cls', 60, 35, 'DonHang', 90], b: ['cls', 250, 35, 'DongHang', 95], c: ['cls', 60, 120, 'Lop', 90], d: ['cls', 250, 120, 'SinhVien', 95], e: ['cls', 400, 35, '/Nguoi/', 90], f: ['cls', 400, 120, 'NhanVien', 95] }, ['a*-b:1||1..*', 'c%-d:0..*||0..*', 'f^e'], 'Hợp thành, kết tập, thừa kế')}
<p>Lớp con thừa kế thuộc tính, thao tác, liên kết của lớp cha, trừ phần private. UML cho đa thừa kế. <b>Lớp trừu tượng</b> (chữ nghiêng hoặc {abstract}) không tạo được đối tượng trực tiếp.</p>
<h3>7. Các bước vẽ từ văn bản</h3>
${so('<b>Danh từ</b> → ứng viên lớp. Bỏ tên riêng (đó là đối tượng), bỏ chính hệ thống đang làm.', '<b>Tính chất, giá trị</b> → thuộc tính.', '<b>Động từ</b> → thao tác hoặc liên kết.', 'Tìm "là một loại" → thừa kế; "gồm", "thuộc" → kết tập hoặc hợp thành.', 'Ghi bội số hai đầu.', 'Ràng buộc không vẽ được thì viết trong { }.')}
<h3>8. Sinh mã</h3>
<p>Lớp thành class, thừa kế thành <code>extends</code>, liên kết nhiều thành mảng hoặc danh sách, enumeration thành enum.</p>
${loi(ds('Ghi bội số nhầm đầu.', 'Đặt hình thoi ở phía bộ phận.', 'Dùng composition khi bộ phận sống độc lập, ví dụ Thiết bị trong Phiếu mượn.', 'Nghĩ mọi lớp phải có thuộc tính và phương thức.', 'Ép mọi quy tắc vào bội số. Quy tắc "không trùng giờ" phải viết thành ràng buộc.'))}`,
nhanh: ['+ public, - private, # protected, ~ package.', 'Bội số ghi ở đầu ĐỐI DIỆN với đối tượng đang xét.', 'Hình thoi đặc: xóa cha mất con, phía tổng thể tối đa 1.', 'Hình thoi rỗng: bộ phận sống độc lập.', 'Quan hệ nhiều-nhiều có thuộc tính riêng thì dùng lớp liên kết.', 'Danh từ là lớp, động từ là thao tác hoặc liên kết.', 'Biểu đồ đối tượng là ảnh chụp tại một thời điểm.', 'Quy tắc theo thời gian, theo trạng thái: viết ràng buộc, không ép vào bội số.'],
viet: [{ q: 'So sánh kết tập và hợp thành: ký hiệu, vòng đời, bội số, ví dụ.', y: ['Kết tập: hình thoi rỗng', 'Hợp thành: hình thoi đặc', 'Kết tập: bộ phận tồn tại độc lập', 'Hợp thành: xóa tổng thể thì xóa bộ phận', 'Hợp thành: phía tổng thể tối đa 1', 'Ví dụ cho mỗi loại'], mau: 'Cả hai đều là quan hệ tổng thể và bộ phận, hình thoi đặt ở phía tổng thể. Kết tập dùng hình thoi rỗng, bộ phận tồn tại độc lập và có thể thuộc nhiều tổng thể, ví dụ Sinh viên trong Lớp thí nghiệm. Hợp thành dùng hình thoi đặc, bộ phận phụ thuộc vòng đời của tổng thể: xóa Đơn hàng thì xóa các Dòng hàng. Vì vậy bội số phía tổng thể của hợp thành tối đa là 1.' }] },

{ id: 'sq', cd: 'sq', ten: 'Biểu đồ tuần tự và giao tiếp', nguon: '04_SequenceDiagram', muc: 'Cao',
html: () => `
<h3>1. Đọc biểu đồ tuần tự</h3>
<p>Biểu đồ hai chiều: <b>ngang</b> là các đối tượng, vai trò tham gia; <b>dọc</b> là thời gian, đi từ trên xuống. Nó mô tả tương tác <b>giữa nhiều</b> đối tượng trong một kịch bản, không phải hành vi của một đối tượng.</p>
${S(['u=:SinhVien', 'c=:DangKyCtrl', 'm=:MonHoc'], ['u>c:dangKy(maMon)', 'c>m:conCho()', 'm-->c:kq', 'alt [kq = true]', 'c>m:them(sv)', 'c-->u:thành công', 'else [else]', 'c-->u:hết chỗ', 'end'], 'Đăng ký môn học')}
<h3>2. Các loại thông điệp</h3>
${bang(['Loại', 'Ký hiệu', 'Ý nghĩa'], [
['Đồng bộ', 'Nét liền, đầu mũi tên <b>đặc</b>', 'Bên gửi <b>chờ</b> trả lời'],
['Bất đồng bộ', 'Nét liền, đầu mũi tên <b>mở</b>', 'Bên gửi <b>không chờ</b>'],
['Trả lời', 'Nét <b>đứt</b>, đầu mở', 'Kết quả của lời gọi đồng bộ, có thể lược nếu đã rõ'],
['Tạo đối tượng', 'Nét đứt chỉ vào đầu lifeline, nhãn new', 'Đối tượng bắt đầu tồn tại từ đó'],
['Hủy đối tượng', 'Dấu × cuối lifeline', 'Đối tượng chấm dứt'],
['Found / Lost', 'Chấm đen ở đầu gửi / đầu nhận', 'Không rõ bên gửi / bên nhận']])}
${S(['a=a:A', 'b=b:B', 'c=c:C'], ['a>b:đồng bộ()', 'b-->a:trả lời', 'a>>b:bất đồng bộ()', 'b+>c:new', 'b>c:lam()', 'x c'], 'So sánh các mũi tên', 170)}
<h3>3. Thứ tự thông điệp</h3>
${vang(ds('Trên <b>cùng một lifeline</b>: cái ở trên xảy ra trước.', 'Hai thông điệp <b>không chung lifeline nào</b> và không nối với nhau: thứ tự <b>tùy ý</b>, dù vẽ cao thấp khác nhau.', 'Gửi luôn trước nhận.'))}
${S(['a=:A', 'b=:B', 'c=:C', 'd=:D', 'e=:E'], ['a>>b:a', 'b>>c:b', 'd>>e:c'], 'a luôn trước b (chung B); c độc lập nên chen vào đâu cũng được', 100)}
<p>Các thứ tự đúng: a→b→c, a→c→b, c→a→b.</p>
<h3>4. Từ biểu đồ tuần tự sang biểu đồ lớp</h3>
${vang('<p>Mũi tên <b>chỉ vào</b> đối tượng của lớp nào thì <b>lớp đó phải có phương thức</b>. Bên gửi chỉ là bên gọi. Kiểu tham số suy ra từ giá trị: y(123) cần y(int), y("abc") cần y(String).</p>')}
<h3>5. Khung kết hợp (combined fragment)</h3>
${bang(['Toán tử', 'Dùng khi', 'Ghi nhớ'], [
['<b>alt</b>', 'Chọn một trong nhiều nhánh', 'Như if/else hoặc switch, guard phải rời nhau, có [else]'],
['<b>opt</b>', 'Có thể làm hoặc không', 'Như if không có else, một toán hạng'],
['<b>loop</b>', 'Lặp', 'loop(min,max) [guard]. Chạy đủ min lần rồi mới xét guard'],
['<b>break</b>', 'Ngoại lệ', 'Guard đúng: chạy khối này rồi <b>bỏ phần còn lại</b> của khung bao ngoài'],
['<b>par</b>', 'Đồng thời', 'Thứ tự giữa các toán hạng tùy ý, trong mỗi toán hạng giữ nguyên'],
['<b>seq</b>', 'Thứ tự yếu (mặc định)', 'Chỉ giữ thứ tự trên cùng lifeline'],
['<b>strict</b>', 'Thứ tự chặt', 'Trên trước dưới, kể cả khác lifeline'],
['<b>critical</b>', 'Vùng không bị ngắt', 'Nguyên tử'],
['<b>ignore / consider</b>', 'Bỏ qua / chỉ xét thông điệp nêu tên', 'Đối nhau'],
['<b>assert</b>', 'Bắt buộc phải đúng như vậy', ''],
['<b>neg</b>', 'Tương tác không được phép xảy ra', '']])}
<p>loop(3,8) giống loop(3..8). loop(8) là đúng 8 lần. loop hoặc loop(*) là 0 đến vô hạn.</p>
<p><b>ref</b>: tham chiếu một biểu đồ tuần tự khác. <b>Gate</b>: thông điệp qua biên khung. <b>State invariant</b>: điều kiện phải đúng tại một thời điểm trên lifeline.</p>
<h3>6. Bốn loại biểu đồ tương tác</h3>
${bang(['Loại', 'Nhấn mạnh'], [['Tuần tự', 'Thứ tự thời gian'], ['Giao tiếp', '<b>Ai trao đổi với ai</b>, thứ tự ghi bằng số thập phân'], ['Thời khắc (timing)', 'Thay đổi trạng thái theo thời gian, trục ngang là thời gian'], ['Bao quát tương tác', 'Thứ tự giữa nhiều tương tác, giống biểu đồ hoạt động']])}
<h3>7. Biểu đồ giao tiếp và cách đánh số</h3>
${G({ u: ['obj', 60, 50, ':UI', 80], c: ['obj', 260, 50, ':Ctrl', 80], s: ['obj', 460, 50, ':Service', 90], r: ['obj', 460, 170, ':Repo', 90] }, ['u-c:1: gui(x) →', 'c-s:1.1: xuLy(x) →', 's-r:1.1.1: luu(x) ↓'], 'Đánh số lồng nhau: 1.1.1 nằm trong lời gọi 1.1')}
<p>Mỗi thông điệp đặt trên liên kết giữa đúng bên gửi và bên nhận. Lời gọi nằm trong lời gọi 1 thì đánh 1.1, 1.2; nằm trong 1.1 thì 1.1.1. Điều kiện ghi trong [ ].</p>
<h3>8. Các bước vẽ</h3>
${so('Chọn một use case, một kịch bản', 'Liệt kê đối tượng tham gia: giao diện, điều khiển, dịch vụ, kho dữ liệu', 'Vẽ thông điệp từ trên xuống', 'Bọc rẽ nhánh vào alt hoặc opt, lặp vào loop', '<b>Đặt việc tạo và lưu vào đúng nhánh</b> đủ điều kiện', 'Đối chiếu: mỗi thông điệp có phương thức ở lớp nhận')}
${loi(ds('Đổi trục: dọc là thời gian, ngang là đối tượng.', 'Tạo hoặc lưu đối tượng trước khi kiểm tra điều kiện.', 'Dùng hai opt độc lập thay cho một alt, khiến cả hai hoặc không nhánh nào chạy.', 'Gán phương thức cho lớp gửi.'))}`,
nhanh: ['Dọc là thời gian, ngang là đối tượng.', 'Đầu đặc: đồng bộ, chờ. Đầu mở: bất đồng bộ. Nét đứt: trả lời.', 'Phương thức thuộc lớp NHẬN mũi tên.', 'Không chung lifeline thì thứ tự tùy ý.', 'alt: chọn một. opt: có hoặc không. loop(min,max): chạy đủ min rồi xét guard. par: đồng thời.', 'break: làm khối ngoại lệ rồi bỏ phần còn lại.', 'Giao tiếp: ai với ai, đánh số 1, 1.1, 1.1.1.', 'Tạo và lưu phải nằm trong nhánh đủ điều kiện.'],
viet: [{ q: 'Trình bày ý nghĩa alt, opt, loop, par. Mỗi loại một ví dụ.', y: ['alt: chọn một nhánh, guard rời nhau', 'opt: tùy chọn, một toán hạng', 'loop: lặp theo min, max, guard', 'par: các toán hạng đồng thời', 'Có ví dụ'], mau: 'alt biểu diễn các nhánh thay thế, mỗi lần chỉ một nhánh có guard đúng được chạy, ví dụ [còn chỗ] thì giữ chỗ, [else] thì từ chối. opt biểu diễn phần có thể xảy ra hoặc không, ví dụ [khách yêu cầu] in hóa đơn. loop(min,max) biểu diễn lặp, chạy đủ min lần rồi mới xét guard, ví dụ nhập mật khẩu tối đa 5 lần là loop(1,5) [sai]. par biểu diễn các phần đồng thời, thứ tự giữa các toán hạng tùy ý, ví dụ vừa gửi email vừa ghi nhật ký.' }] },

{ id: 'st', cd: 'st', ten: 'Biểu đồ máy trạng thái', nguon: '03_StateMachineDiagram', muc: 'Vừa',
html: () => `
<h3>1. Dùng khi nào</h3>
<p>Mô tả các trạng thái của <b>một</b> đối tượng và cách nó đổi trạng thái khi có <b>sự kiện</b>. Ví dụ giảng đường: Trống ↔ Đang dùng.</p>
${G({ i: ['init', 12, 40], a: ['state', 100, 40, 'Trống', 90], b: ['state', 330, 40, 'Đang dùng', 100] }, ['i>a', 'a>b@100,10;330,10:chiemDung()', 'b>a@330,72;100,72:traPhong()'])}
<h3>2. Cú pháp chuyển tiếp</h3>
<div class="cong-thuc"><b>sự kiện [điều kiện] / hành động</b></div>
${ds('Sự kiện xảy ra → xét guard.', 'Guard <b>đúng</b>: rời trạng thái (chạy exit), chạy hành động của chuyển tiếp, vào trạng thái mới (chạy entry).', 'Guard <b>sai</b>: không chuyển, sự kiện bị <b>bỏ qua</b>, hành động không chạy.', 'Không ghi sự kiện: chuyển khi hoạt động trong trạng thái đã xong (completion event).')}
<h3>3. Hoạt động bên trong trạng thái</h3>
${bang(['Từ khóa', 'Chạy khi'], [['entry /', 'Vào trạng thái'], ['do /', 'Trong lúc ở trạng thái'], ['exit /', 'Rời trạng thái']])}
${vang('<p>Thứ tự khi chuyển: <b>exit</b> của trạng thái cũ → <b>hành động</b> trên mũi tên → <b>entry</b> của trạng thái mới.</p>')}
<h3>4. Ví dụ tính toán (slide): giá trị x sau sự kiện e</h3>
${G({ a: ['state', 110, 45, 'S1\nentry / x = 4\nexit / x = 5', 130, 66], b: ['state', 440, 45, 'S2\nentry / x = x + 1', 140, 50] }, ['a>b:e [x == 4] / x = 10'])}
<p>Khi e tới, x = 4 nên guard <b>đúng</b> (guard xét trước exit). exit: x = 5. Hành động: x = 10. entry S2: x = 11. Kết quả <b>11</b>.</p>
<h3>5. Chuyển tiếp trong và ngoài</h3>
${bang(['', 'Internal', 'External'], [['Rời trạng thái?', 'Không', 'Có, rồi vào lại'], ['Chạy exit, entry?', '<b>Không</b>', '<b>Có</b>'], ['Vị trí viết', 'Trong khung trạng thái', 'Mũi tên vòng lại chính nó']])}
<h3>6. Các loại sự kiện</h3>
${bang(['Loại', 'Ví dụ'], [['Signal event', 'rightmousedown'], ['Call event', 'register(exam)'], ['Time event', 'after(5 seconds), when(time == 16:00)'], ['Change event', 'when(x &gt; y): kiểm tra <b>liên tục</b>'], ['Any receive event', 'all: mọi sự kiện không kích hoạt chuyển tiếp khác'], ['Completion event', 'Tự sinh khi việc trong trạng thái xong']])}
<p>Change event được kiểm tra liên tục, còn guard <b>chỉ</b> xét khi sự kiện xảy ra.</p>
<h3>7. Các loại nút</h3>
${bang(['Nút', 'Ghi nhớ'], [
['Initial', 'Trạng thái giả, không có cạnh vào, không dừng ở đó'],
['Final state', 'Trạng thái <b>thật</b>, đối tượng có thể ở đó mãi'],
['Terminate (×)', 'Đối tượng chấm dứt tồn tại'],
['Decision', 'Chọn chuyển tiếp theo điều kiện'],
['Parallelization / Synchronization', 'Tách / gộp luồng đồng thời'],
['Composite state', 'Chứa trạng thái con, mỗi lúc chỉ một con hoạt động'],
['Orthogonal state', 'Chia vùng bằng nét đứt, <b>mỗi vùng</b> có một con hoạt động'],
['Submachine', 'Dùng lại một máy trạng thái khác'],
['History H / H*', 'Nhớ trạng thái con cuối cùng: H chỉ cùng mức, H* nhớ sâu mọi mức'],
['Entry / Exit point', 'Vào, ra trạng thái phức hợp mà không cần biết bên trong']])}
<h3>8. Vào và ra trạng thái phức hợp</h3>
${ds('Vào tới biên: chạy entry của trạng thái ngoài, rồi từ nút bắt đầu bên trong vào trạng thái con.', 'Vào thẳng trạng thái con: entry ngoài → entry của con đó.', 'Rời: exit của con (<b>trong trước</b>) → exit của ngoài → hành động trên mũi tên → entry trạng thái đích.', 'Trạng thái trực giao: phải tới final ở <b>mọi vùng</b> mới có completion event.')}
${loi(ds('Đặt tên trạng thái bằng động từ hành động. Trạng thái nên là tình trạng: "Chờ duyệt", "Đã duyệt".', 'Cho rằng guard sai thì tự chuyển sang trạng thái khác.', 'Để hành động ở trạng thái sai chỗ, ví dụ timeout từ "Đã xác nhận" thay vì "Chờ xác nhận".'))}`,
nhanh: ['Nhãn: sự kiện [điều kiện] / hành động.', 'Thứ tự: exit cũ → hành động → entry mới. Guard xét trước tất cả.', 'Guard sai: sự kiện bị bỏ qua, không chạy hành động.', 'Internal không chạy entry/exit; external có.', 'Change event xét liên tục; guard chỉ xét khi có sự kiện.', 'H nhớ cùng mức, H* nhớ mọi mức.', 'Trực giao: mỗi vùng một trạng thái con cùng hoạt động.'],
viet: [{ q: 'Giải thích nhãn "duyet [hopLe] / guiEmail" trên chuyển tiếp từ Chờ duyệt sang Đã duyệt. Điều gì xảy ra khi hopLe sai?', y: ['duyet là sự kiện kích hoạt', 'hopLe là điều kiện (guard)', 'guiEmail là hành động khi chuyển', 'Guard sai: ở lại Chờ duyệt, bỏ qua sự kiện', 'Guard sai: không gửi email'], mau: 'duyet là sự kiện kích hoạt, [hopLe] là điều kiện được xét khi sự kiện xảy ra, guiEmail là hành động chạy trong lúc chuyển. Khi duyet xảy ra và hopLe đúng, đối tượng rời Chờ duyệt, gửi email, sang Đã duyệt. Khi hopLe sai, chuyển tiếp không xảy ra, sự kiện bị bỏ qua, đối tượng ở lại Chờ duyệt và không gửi email.' }] },

{ id: 'kt', cd: 'uml', ten: 'Đối chiếu chéo giữa các biểu đồ', nguon: 'Ch06 (Verification & Validation), Ch02-03 bản đầy đủ', muc: 'Cao',
html: () => `
<p>Dạng bài "bản nháp chưa khớp yêu cầu, hãy sửa" kiểm tra đúng kỹ năng này. Cứ rà theo bảng.</p>
${bang(['So', 'Phải khớp', 'Sai điển hình'], [
['Use case ↔ Đặc tả', 'Mỗi use case đúng một đặc tả và ngược lại. Quan hệ ghi ở đâu cũng phải có ở nơi kia', 'Đặc tả có extend mà biểu đồ không vẽ'],
['Đặc tả ↔ Hoạt động', 'Mỗi hành động ứng với ít nhất một sự kiện, cùng thứ tự. Đối tượng ở object node phải được nhắc trong luồng', 'Đảo thứ tự bước'],
['Tác nhân ↔ Đặc tả', 'Tác nhân trong đặc tả phải có trên biểu đồ và nối với use case', 'Thiếu liên kết'],
['Tuần tự ↔ Lớp', 'Thông điệp là thao tác của lớp nhận, tham số khớp kiểu', 'Phương thức đặt ở lớp gửi'],
['Tuần tự ↔ Hoạt động', 'alt khớp decision, par khớp fork, cùng điều kiện', 'Hai opt độc lập thay cho alt'],
['Đối tượng ↔ Lớp', 'Số liên kết đúng bội số', 'Một phiếu gắn hai yêu cầu'],
['Trạng thái ↔ Nghiệp vụ', 'Mỗi sự kiện chỉ có hiệu lực ở trạng thái cho phép', 'timeout sau khi đã xác nhận']])}
<h3>Quy trình 4 bước cho bài "tìm lỗi và sửa"</h3>
${so('Gạch chân từng quy tắc trong đề: "luôn", "chỉ khi", "tối đa một", "không được".', 'Với mỗi quy tắc, chạy thử biểu đồ bằng <b>một ca cụ thể</b> (đủ điều kiện, thiếu điều kiện, lặp lại).', 'Ghi hậu quả sai: dữ liệu thừa, báo nhầm, chạy hai lần, treo.', 'Sửa <b>ít nhất có thể</b>, nói rõ nút nào, nhánh nào, và chạy lại ca lúc nãy.')}`,
nhanh: ['Mỗi quy tắc trong đề, thử bằng một ca cụ thể.', 'Thông điệp ↔ phương thức lớp nhận.', 'alt ↔ decision, par ↔ fork.', 'Mỗi use case đúng một đặc tả.', 'Sửa tối thiểu, nêu vị trí và lý do.'],
viet: [{ q: 'Nêu bốn điểm cần kiểm tra để các biểu đồ nhất quán với nhau.', y: ['Mỗi use case có đúng một đặc tả', 'Hành động khớp sự kiện trong luồng, đúng thứ tự', 'Thông điệp khớp phương thức lớp nhận', 'Ảnh chụp đối tượng đúng bội số'], mau: 'Thứ nhất, mỗi use case trên biểu đồ có đúng một đặc tả và các quan hệ include, extend khớp nhau. Thứ hai, mỗi hành động trên biểu đồ hoạt động ứng với ít nhất một sự kiện trong đặc tả, theo cùng thứ tự. Thứ ba, mỗi thông điệp trong biểu đồ tuần tự phải là phương thức của lớp nhận. Thứ tư, số liên kết giữa các đối tượng phải đúng bội số của biểu đồ lớp.' }] },

{ id: 'bs', cd: null, ten: 'Bổ sung: DFD, ERD, CSDL, giao diện', nguon: 'Ngoài slide của môn', muc: 'Đọc thêm',
html: () => `
<div class="hop-loi"><b>Ngoài slide</b><p>Slide của môn không có bài giảng về những phần này. Đề cương ở Ch00 chỉ nhắc tên "thiết kế giao diện" và "thiết kế dữ liệu". Đây là kiến thức phổ thông để bạn không bỡ ngỡ. Học sau cùng, nếu còn thời gian, và hỏi lại giảng viên xem có thi không.</p></div>
<h3>DFD (biểu đồ luồng dữ liệu)</h3>
${bang(['Phần tử', 'Ý nghĩa', 'Tên đặt'], [['Tiến trình', 'Biến đổi dữ liệu', 'Động từ'], ['Luồng dữ liệu', 'Dữ liệu di chuyển', 'Danh từ'], ['Kho dữ liệu', 'Nơi lưu', 'Danh từ'], ['Tác nhân ngoài', 'Nguồn hoặc đích dữ liệu', 'Danh từ']])}
${ds('Các mức: ngữ cảnh (một tiến trình duy nhất) → mức 0 → mức 1.', 'Khi phân rã phải <b>cân bằng</b>: luồng vào, ra của mức con khớp mức cha.', 'Hai kho, hai tác nhân, hoặc kho và tác nhân không nối trực tiếp, phải qua tiến trình.', 'Tiến trình không được chỉ có vào (lỗ đen) hoặc chỉ có ra.')}
<h3>ERD và chuyển sang bảng</h3>
${bang(['Quan hệ', 'Cách chuyển thành bảng'], [['1 - 1', 'Khóa ngoại đặt ở một trong hai bảng'], ['1 - nhiều', 'Khóa ngoại đặt ở bảng phía <b>nhiều</b>'], ['Nhiều - nhiều', 'Thêm <b>bảng trung gian</b> chứa hai khóa ngoại và thuộc tính của quan hệ'], ['Thừa kế', 'Một bảng chung, hoặc bảng cha và bảng con dùng chung khóa']])}
<h3>Chuẩn hóa</h3>
${ds('<b>1NF</b>: mỗi ô một giá trị.', '<b>2NF</b>: 1NF và không thuộc tính nào chỉ phụ thuộc một phần khóa.', '<b>3NF</b>: 2NF và không phụ thuộc bắc cầu.')}
<h3>Thiết kế giao diện</h3>
${ds('Bố cục rõ, nhất quán, ít thao tác.', 'Kiểm tra dữ liệu nhập, báo lỗi rõ và chỉ cách sửa.', 'Luôn cho biết đang ở đâu, cho hoàn tác.')}
<p>Slide Ch04 có ví dụ chuẩn giao diện: nhãn chữ đậm, căn trái, kết thúc bằng dấu hai chấm; thứ tự tab từ trên trái xuống dưới phải.</p>`,
nhanh: ['DFD: tiến trình, luồng, kho, tác nhân ngoài. Mức con cân bằng với mức cha.', '1-nhiều: khóa ngoại ở phía nhiều. Nhiều-nhiều: bảng trung gian.', '1NF một giá trị, 2NF không phụ thuộc một phần, 3NF không bắc cầu.'], viet: [] }
];
