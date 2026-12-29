/* lo-trinh.js: lộ trình 10 ngày. viec: [mã, nội dung, liên kết, chữ của liên kết] */
const LO_TRINH = [
{ ngay: '2026-12-28', loai: 'ly', ten: 'Nền tảng: SDLC, hướng đối tượng, UML', moTa: 'Đề thật chỉ có khoảng 1 câu phần này, nên học để hiểu, đừng sa đà.', viec: [
['a1', 'Đọc chương SDLC, phân biệt Waterfall, V-model, Spiral, tăng dần và lặp', 'kien-thuc/sdlc', 'Học'],
['a2', 'Đọc chương Hướng đối tượng, tự nêu ví dụ đóng gói, thừa kế, đa hình', 'kien-thuc/oo', 'Học'],
['a3', 'Đọc chương UML, thuộc mỗi biểu đồ dùng để trả lời câu hỏi gì', 'kien-thuc/uml', 'Học'],
['a4', 'Làm các câu luyện nhanh cuối mỗi chương'],
['a5', 'Gấp trang lại, tự viết so sánh Waterfall và Spiral', 'kien-thuc/sdlc', 'Viết']] },
{ ngay: '2026-12-29', loai: 'ly', ten: 'Biểu đồ use case (khoảng 3,75 điểm)', moTa: 'Một trong hai phần nặng điểm nhất. Dành buổi học dài nhất cho hôm nay và ngày mai.', viec: [
['b1', 'Học kỹ chương Use case, nhất là chiều mũi tên include và extend', 'kien-thuc/uc', 'Học'],
['b2', 'Vẽ ra giấy một biểu đồ có đủ tác nhân, include, extend, kế thừa'],
['b3', 'Làm phần luyện nhanh, đúng từ 80% trở lên', 'kien-thuc/uc', 'Luyện'],
['b4', 'Tự viết lại cả hai câu ở phần "Tự viết lại từ trí nhớ"', 'kien-thuc/uc', 'Viết'],
['b5', 'Làm câu tự luận 1 (Kiosk) của đề cuối kỳ số 1, rồi mới xem lời giải', 'chua-de/ck1', 'Mở đề']] },
{ ngay: '2026-12-30', loai: 'ly', ten: 'Biểu đồ hoạt động (khoảng 3,75 điểm)', moTa: 'Trọng tâm là phân biệt decision với fork, merge với join, flow final với activity final.', viec: [
['c1', 'Học kỹ chương Biểu đồ hoạt động, tập lần theo token', 'kien-thuc/ad', 'Học'],
['c2', 'Vẽ ra giấy quy trình rút tiền ATM có rẽ nhánh và song song'],
['c3', 'Làm phần luyện nhanh, thêm ít nhất 5 câu sinh mới dạng chuỗi hành động', 'kien-thuc/ad', 'Luyện'],
['c4', 'Tự viết lại cả hai câu của chương', 'kien-thuc/ad', 'Viết'],
['c5', 'Làm câu tự luận 2 (Mua vé tại kiosk) của đề cuối kỳ số 1', 'chua-de/ck1', 'Mở đề']] },
{ ngay: '2026-12-31', loai: 'ly', ten: 'Biểu đồ tuần tự và giao tiếp (khoảng 1,5 điểm)', moTa: 'Nắm thứ tự thông điệp, phương thức thuộc lớp nhận, và các khung alt, opt, loop, par.', viec: [
['d1', 'Học chương Biểu đồ tuần tự và giao tiếp', 'kien-thuc/sq', 'Học'],
['d2', 'Vẽ ra giấy biểu đồ tuần tự đăng nhập có khung alt'],
['d3', 'Làm phần luyện nhanh', 'kien-thuc/sq', 'Luyện'],
['d4', 'Tự viết lại câu của chương', 'kien-thuc/sq', 'Viết'],
['d5', 'Ôn lại các câu sai của 3 ngày đầu', 'sai', 'Ôn']] },
{ ngay: '2027-01-01', loai: 'ly', ten: 'Biểu đồ lớp và biểu đồ đối tượng', moTa: 'Khoảng 0,75 điểm ở đề thật, nhưng có trong bài luyện tự luận.', viec: [
['e1', 'Học chương Biểu đồ lớp, tập đọc bội số theo cả hai chiều', 'kien-thuc/cd', 'Học'],
['e2', 'Vẽ ra giấy biểu đồ lớp cho hệ thống bán hàng'],
['e3', 'Làm phần luyện nhanh', 'kien-thuc/cd', 'Luyện'],
['e4', 'Tự viết lại câu của chương', 'kien-thuc/cd', 'Viết']] },
{ ngay: '2027-01-02', loai: 'ly', ten: 'Máy trạng thái, yêu cầu, quản lý dự án', moTa: 'Không có trong đề cuối kỳ số 1 nhưng có trong đề mô phỏng.', viec: [
['f1', 'Học chương Máy trạng thái, thuộc thứ tự exit, hành động, entry', 'kien-thuc/st', 'Học'],
['f2', 'Học chương Thu thập yêu cầu', 'kien-thuc/yc', 'Học'],
['f3', 'Đọc chương Quản lý dự án, tự tính lại ví dụ NPV và ROI', 'kien-thuc/qlda', 'Học'],
['f4', 'Đọc chương Đối chiếu chéo giữa các biểu đồ', 'kien-thuc/kt', 'Học'],
['f5', 'Vẽ ra giấy máy trạng thái của một đơn hàng'],
['f6', 'Nếu còn sức: lướt chương Bổ sung (ngoài slide)', 'kien-thuc/bs', 'Đọc']] },
{ ngay: '2027-01-03', loai: 'chua', ten: 'Chữa đề mẫu', moTa: 'Làm đề thật dưới áp lực thời gian trước, sau đó đọc giải thích của từng câu.', viec: [
['g1', 'Làm đề cuối kỳ số 1 ở chế độ thi, đủ 75 phút', 'thi', 'Vào thi'],
['g2', 'Đọc lời giải mọi câu sai và mọi câu đoán mò', 'chua-de/ck1', 'Lời giải'],
['g3', 'Làm và chữa đề mô phỏng', 'chua-de/mp', 'Mở đề'],
['g4', 'Ghi 5 lỗi mình hay mắc nhất ra giấy']] },
{ ngay: '2027-01-04', loai: 'thi', ten: 'Thi thử toàn diện và luyện tự luận', moTa: 'Ngày luyện nặng cuối cùng trước khi nhường chỗ cho hai môn thi ngày 06/01.', viec: [
['h1', 'Thi thử đề 1, đủ 75 phút', 'thi', 'Vào thi'],
['h2', 'Thi thử đề 2, đủ 75 phút', 'thi', 'Vào thi'],
['h3', 'Làm bài C1 đến C4 của bài luyện tự luận', 'chua-de/tl', 'Mở bài'],
['h4', 'Ôn hết câu sai trong ngày', 'sai', 'Ôn']] },
{ ngay: '2027-01-05', loai: 'thi', ten: 'Một đề thi thử, học nhẹ', moTa: 'Mai thi Lịch sử Đảng và Công nghệ dạy học, nên môn này chỉ giữ nhịp.', viec: [
['i1', 'Thi thử đề 3', 'thi', 'Vào thi'],
['i2', 'Ôn câu sai', 'sai', 'Ôn'],
['i3', 'In phiếu mang đi thi và đọc qua một lượt', 'phieu', 'Mở phiếu']] },
{ ngay: '2027-01-06', loai: 'thi', ten: 'Sau khi thi xong hai môn: tổng ôn', moTa: 'Nghỉ một lúc rồi ôn ngắn. Không học kiến thức mới.', viec: [
['k1', 'Thi thử đề 4. Nếu mệt thì chỉ làm phần trắc nghiệm', 'thi', 'Vào thi'],
['k2', 'Đọc tóm tắt nhanh của chương Use case và Biểu đồ hoạt động', 'phieu', 'Mở phiếu'],
['k3', 'Viết lại từ trí nhớ dàn ý trả lời câu tự luận use case và câu tự luận hoạt động', 'kien-thuc/uc', 'Viết'],
['k4', 'Chuẩn bị tài liệu giấy, bút, thẻ sinh viên. Đi ngủ sớm']] }
];
