// 11 bài học. tn: trắc nghiệm [câu hỏi, [đáp án ĐÚNG đặt đầu tiên, ...], giải thích]; trang tự xáo thứ tự khi hiện.
// data-flow="A|B|C" vẽ chuỗi bước; data-fig="..." vẽ hình trong app.js. .bs = phần bổ sung ngoài bài giảng.
const BAI=[
{n:1,ten:'Phương tiện dạy học là gì',ng:'Bài giảng 1.1',cau:'c7',
y:'Phương tiện dạy học là cấu trúc ký hiệu có chứa nội dung, được lưu trữ, do người dạy tạo ra hoặc chọn, để truyền đạt và để trao đổi với người học.',
than:`<h3>Bắt đầu từ chữ “medium”</h3>
<p>Chữ “phương tiện” gốc Latinh là <i>medium</i>, dịch sang tiếng Đức có hai nghĩa. <i>Mitte</i> chỉ vị trí: thứ đứng ở giữa A và B. <i>Mittler</i> chỉ chức năng: thứ đứng giữa đó làm việc gì, cụ thể là chuyển giao từ A sang B, và làm trung gian để A và B trao đổi qua lại.</p>
<p>Vậy phương tiện không chỉ là một ống dẫn một chiều. Nó còn là chỗ để hai bên cùng nhìn vào và bàn bạc. Cả chương 1 xoay quanh hai việc này.</p>
<h3>Định nghĩa cần viết được trong bài thi</h3>
<blockquote>Phương tiện dạy học là một cấu trúc ký hiệu được lưu trữ, do người dạy chủ động tạo lập hoặc lựa chọn sử dụng, nhằm truyền đạt nội dung đến người học và trao đổi, tranh luận với người học về nội dung đó.</blockquote>
<p>Tách ra bốn mảnh cho dễ nhớ: nó <b>là gì</b> (cấu trúc ký hiệu mang nội dung), <b>ở trạng thái nào</b> (được lưu trữ, nên dùng lại được), <b>của ai</b> (người dạy tạo hoặc chọn có chủ đích), <b>để làm gì</b> (truyền đạt và trao đổi).</p>
<div data-flow="Giáo viên (người gửi)|Phương tiện: cấu trúc ký hiệu + nội dung|Người học (người nhận)" data-cap="Chiều đi là truyền đạt. Người học hỏi lại, tranh luận dựa trên chính phương tiện đó là trao đổi."></div>
<h3>Hai thuộc tính cơ bản</h3>
<p><b>Truyền đạt nội dung.</b> Phương tiện biến suy nghĩ của thầy thành chữ, hình, âm thanh để trò tiếp nhận được. Không có nó, những thứ quá nhỏ, quá nhanh hay quá trừu tượng rất khó giảng bằng lời.</p>
<p><b>Trao đổi về nội dung.</b> Nội dung nằm trong ký hiệu gồm ba thứ để hai bên bàn: cách thể hiện tư duy của người gửi, mục tiêu người gửi muốn đạt, và phương pháp người gửi đã chọn. Nhờ trao đổi, thầy biết trò hiểu đến đâu.</p>
<p>Ví dụ: thầy chiếu sơ đồ lực nâng cánh máy bay. Trò nhìn ra không khí phía trên cánh đi nhanh hơn, đó là truyền đạt. Một bạn hỏi “nếu lật ngược cánh thì sao”, cả lớp chỉ vào sơ đồ để tranh luận, đó là trao đổi.</p>
<h3>Ký hiệu và cấu trúc ký hiệu</h3>
<p>Mỗi ký hiệu là sự thống nhất của hai phần. <b>Hình thức quy ước</b> là cái hai bên đã thống nhất, chứa thông tin và không đổi. <b>Vật mang</b> là hình ảnh vật lý, có thể đổi. Biển “đường ưu tiên” in trên giấy hay đúc bằng kim loại vẫn cùng nghĩa: vật mang đổi, hình thức giữ nguyên.</p>
<p>Cấu trúc ký hiệu là sự tổ hợp và sắp xếp ký hiệu theo quy tắc để truyền đạt thông tin. Có hai dạng nên phân biệt:</p>
<ul><li>Dạng ký tự: thống nhất cả hình thức lẫn ý nghĩa, có quy tắc kết hợp rõ (ngữ pháp, công thức).</li><li>Dạng hình ảnh: chỉ thống nhất về hình thức, ý nghĩa phụ thuộc vào các hình bên cạnh, hầu như không có quy tắc kết hợp sẵn. Vì vậy hình ảnh thường cần chú thích.</li></ul>
<h3>Máy tính, Internet, đĩa CD có phải phương tiện dạy học không</h3>
<p>Theo định nghĩa của bài giảng thì không. Chúng là hệ thống kỹ thuật để xử lý, lưu trữ, truyền tải ký hiệu. Slide, đoạn phim, bài mô phỏng chạy trên máy mới là phương tiện. Bản cheatsheet 2023 có liệt kê máy tính, máy chiếu là phương tiện, đó là cách nói hằng ngày; khi làm bài hãy theo định nghĩa của bài giảng.</p>
<p>Các quan điểm khác để so sánh: Weidenmann coi mọi thứ truyền tải được nội dung trong dạy học là phương tiện, không nhắc đến nội dung bên trong. McLuhan thì ngược lại, nói “phương tiện là thông điệp”.</p>
<h3>Phần mở đầu của thầy: công nghệ dạy học là gì</h3>
<p><b>Tiếp cận</b> là chọn chỗ đứng, góc nhìn để xem xét một đối tượng. Dạy học theo <b>tiếp cận nội dung</b> chú trọng người học biết gì; theo <b>tiếp cận năng lực</b> chú trọng người học làm được gì, trong đó năng lực gồm kiến thức, kỹ năng và thái độ.</p>
<blockquote>Công nghệ là một hệ thống phương tiện, phương pháp và kỹ năng nhằm vận dụng quy luật khách quan, tác động vào một đối tượng nào đó, đạt một hiệu quả xác định cho con người.</blockquote>
<p>Đủ năm thành tố: đối tượng chịu tác động, thành quả, phương tiện, phương pháp, kỹ năng. Áp vào dạy học thì đối tượng là con người, thành quả là nhân cách được hình thành.</p>
<p>Nói gọn theo phạm vi môn này: <b>công nghệ dạy học là ngành khoa học nghiên cứu việc xây dựng, ứng dụng các phương tiện mới vào quá trình dạy học</b>. Nhìn theo quan điểm công nghệ là hỏi có làm được không (tính khả thi, nhờ phương tiện và phương pháp) và làm có tốt không (tính hiệu quả, nhờ kỹ năng).</p>`,
thi:'Đề 2023 hỏi thẳng hai thuộc tính cơ bản và bắt phân tích bằng thực tế. Hãy chuẩn bị sẵn một ví dụ ở môn bạn định dạy, dùng được cho cả hai thuộc tính.',
tn:[['Hai chức năng sư phạm cơ bản của phương tiện dạy học là gì?',['Truyền đạt nội dung và trao đổi về nội dung đó','Lưu trữ và trình chiếu','Minh họa và kiểm tra','Tạo dựng và trình diễn'],'Hai mục đích này nằm ngay ở cuối định nghĩa.'],
['Theo định nghĩa trong bài giảng, thứ nào là phương tiện dạy học?',['Đoạn hoạt hình mô tả dòng điện do giáo viên chọn','Máy chiếu trong lớp','Mạng Internet của trường','Ổ cứng USB'],'Ba thứ còn lại là hệ thống kỹ thuật để lưu trữ, truyền tải, trình diễn.'],
['Phần nào của ký hiệu là bất biến?',['Hình thức quy ước','Vật mang ký hiệu','Chất liệu in','Màu mực'],'Thông tin nằm ở hình thức đã được hai bên thống nhất, vật mang có thể thay đổi.'],
['Ký hiệu dạng hình ảnh khác dạng ký tự ở điểm nào?',['Hầu như không có quy tắc kết hợp định sẵn','Không có hình thức thống nhất','Không truyền đạt được thông tin','Luôn có ngữ pháp rõ ràng'],'Vì thiếu quy tắc kết hợp nên ý nghĩa của hình phụ thuộc ngữ cảnh.'],
['Trong định nghĩa, vì sao phương tiện phải “được lưu trữ”?',['Để dùng lại được và chuyển giao cho người khác','Để tiết kiệm điện','Để không cần giáo viên','Để chỉ một người sở hữu'],'Bài giảng coi khả năng ứng dụng lại là lý do thực tế của yêu cầu này.'],
['Mũi tên vẽ, cành cây bẻ cong và đá xếp cùng báo “rẽ phải”. Phần nào thay đổi?',['Vật mang ký hiệu','Hình thức quy ước','Nội dung','Người nhận'],'Hình thức quy ước là phần bất biến, vật mang là phần thay đổi được.'],
['Theo slide của thầy, công nghệ gồm ba thành phần nào?',['Phương tiện, phương pháp, kỹ năng','Máy tính, mạng, phần mềm','Mục tiêu, nội dung, đánh giá','Giáo viên, học sinh, nhà trường'],'Kèm đối tượng chịu tác động và thành quả thì đủ năm thành tố.']]},
{n:2,ten:'Phương tiện, công cụ, sự trình diễn',ng:'Bài giảng 1.2',cau:'c4',
y:'Công cụ là cái làm ra phương tiện, phương tiện là cái mang nội dung, sự trình diễn là cái đưa phương tiện đến người học.',
than:`<h3>Ba câu hỏi để tách ba khái niệm</h3>
<ul><li>Dùng cái gì để <b>làm ra</b> nó? Đó là công cụ.</li><li>Cái gì <b>mang nội dung</b> bài học? Đó là phương tiện.</li><li>Dùng cái gì, cách nào để người học <b>nhìn, nghe thấy</b> nó? Đó là sự trình diễn.</li></ul>
<div data-flow="Người chế tạo|Công cụ|Phương tiện|Vật trình diễn|Người sử dụng" data-cap="Thứ tự này là hình 1.3 và 1.4 trong bài giảng, có thể vẽ lại vào bài thi."></div>
<div class="scroll"><table><thead><tr><th>Công cụ</th><th>Phương tiện</th><th>Vật trình diễn</th></tr></thead><tbody>
<tr><td>Bút viết</td><td>Nội dung trên phim trong</td><td>Máy chiếu Overhead</td></tr>
<tr><td>Máy ảnh</td><td>Bức ảnh cái cây trên giấy</td><td>Quyển sách</td></tr>
<tr><td>Máy quay, phần mềm dựng</td><td>Đoạn phim</td><td>Máy chiếu phim, màn hình</td></tr>
<tr><td>Máy tính, phần mềm hoạt hình</td><td>Hoạt hình lưu trong bộ nhớ</td><td>Máy tính và trình phát</td></tr>
<tr><td>Canva, PowerPoint</td><td>Bộ slide có nội dung bài học</td><td>Trình chiếu bằng máy chiếu</td></tr></tbody></table></div>
<h3>Một thiết bị có thể đóng hai vai</h3>
<p>Máy tính là công cụ khi thầy ngồi soạn slide, là vật trình diễn khi thầy chiếu slide đó trên lớp. Vì vậy đừng gán nhãn theo tên thiết bị, hãy gán theo việc nó đang làm lúc đó. Đây là chỗ người chấm dễ kiểm tra bạn có hiểu thật không.</p>
<p>Về chữ “sự trình diễn”: bài giảng dùng nó cho kỹ thuật cần để giới thiệu phương tiện (máy chiếu, trình phát). Vở ghi 2025 ghi là “cách thức sử dụng phương tiện trong dạy học”. Hai cách không chống nhau, trong bài bạn viết: “kỹ thuật và cách thức đưa phương tiện đến người học”.</p>
<h3>Vì sao phải phân biệt</h3>
<p>Slide của thầy nêu hai lý do, nên viết trước:</p>
<ul><li>Công cụ và sự trình diễn <b>không có chức năng sư phạm</b>. Chức năng đó nằm ở phương tiện.</li><li>Đầu tư cho công cụ và thiết bị trình diễn <b>chỉ có ý nghĩa trong việc sử dụng phương tiện</b> và các chức năng của nó.</li></ul>
<p>Sau đó thêm lập luận riêng, vì vở ghi 2025 có ghi “về tự nghĩ lại”. Bốn ý dùng được:</p>
<ol><li><b>Đầu tư đúng chỗ.</b> Mua máy chiếu xịn không làm bài giảng hay hơn nếu slide kém. Chất lượng dạy học nằm ở phương tiện, thiết bị chỉ là điều kiện.</li>
<li><b>Tìm đúng chỗ hỏng.</b> Lớp không hiểu bài: do nội dung slide sai, do phần mềm soạn hạn chế, hay do chiếu mờ, nói nhanh? Ba nguyên nhân, ba cách sửa.</li>
<li><b>Lựa chọn linh hoạt.</b> Cùng một phương tiện có thể làm bằng nhiều công cụ và trình diễn nhiều cách. Mất điện vẫn phát được bản in của slide.</li>
<li><b>Dùng lại và chia sẻ được.</b> Tách riêng nội dung khỏi thiết bị thì mới lưu trữ, chuyển giao phương tiện cho người khác.</li></ol>`,
thi:'Đề 2021 hỏi: lấy ví dụ để phân biệt, và tại sao phải phân biệt. Nên lấy hai ví dụ, một truyền thống và một kỹ thuật số, rồi mới nêu lý do.',
tn:[['Giáo viên dùng Canva làm infographic rồi chiếu lên tivi. Đâu là phương tiện?',['Infographic có nội dung bài học','Canva','Tivi','Máy tính của giáo viên'],'Canva là công cụ, tivi là vật trình diễn.'],
['Máy tính lúc đang chiếu slide trong lớp đóng vai gì?',['Vật trình diễn','Phương tiện','Công cụ tạo dựng','Nội dung'],'Gán vai theo việc đang làm, không theo tên thiết bị.'],
['Slide đẹp, đúng nội dung nhưng học sinh ngồi cuối không đọc được vì phòng quá sáng. Vấn đề ở đâu?',['Sự trình diễn','Phương tiện','Công cụ','Mục tiêu dạy học'],'Nội dung không sai, chỗ hỏng là khâu đưa nội dung đến người học.'],
['Thứ tự đúng theo hình 1.3 là gì?',['Công cụ, phương tiện, vật trình diễn','Vật trình diễn, công cụ, phương tiện','Phương tiện, công cụ, vật trình diễn','Công cụ, vật trình diễn, phương tiện'],'Chế tạo trước, có phương tiện, rồi mới trình bày.'],
['Theo slide của thầy, vì sao phải phân biệt công cụ, phương tiện, sự trình diễn?',['Vì công cụ và sự trình diễn không có chức năng sư phạm','Vì công cụ đắt hơn phương tiện','Vì mỗi thứ do một người làm','Vì sự trình diễn quan trọng nhất'],'Do đó đầu tư thiết bị chỉ có ý nghĩa khi phục vụ việc sử dụng phương tiện.']]},
{n:3,ten:'Năm cách phân loại phương tiện',ng:'Bài giảng 1.3',cau:'c5',
y:'Năm tiêu chí: ký hiệu sử dụng, cách tạo dựng và trình diễn, phương thức tác động, cách lưu trữ, trình độ phát triển tư duy.',
than:`<p>Đây là bài quan trọng nhất. Cả đề 2021 và đề 2023 đều có câu “hãy sắp xếp … theo các tiêu chí phân loại”. Học xong bài này, làm ngay phần <a href="#phan-loai">Tập phân loại</a>.</p>
<h3>1. Theo hệ thống ký hiệu sử dụng</h3>
<p>Nó gồm chữ, hình hay tiếng? Có phương tiện văn bản, hình ảnh, âm thanh, và kết hợp. Đủ cả ba loại gọi là đa phương tiện (Hyper/Multimedia). Khi kết hợp, cần xác định loại nào mang thông tin chính để định hướng người học.</p>
<h3>2. Theo cách tạo dựng và trình diễn</h3>
<p>Đếm xem có mấy khâu cần thiết bị kỹ thuật:</p>
<ul><li>Sơ cấp: không khâu nào. Ví dụ lời giảng, cử chỉ minh họa của thầy.</li><li>Thứ cấp: một trong hai khâu. Ví dụ tranh in, bản vẽ, sách: cần thiết bị để làm, xem thì không cần.</li><li>Cao cấp: cả hai khâu. Ví dụ PowerPoint, mô phỏng, phim hoạt hình.</li></ul>
<p>Cách phân này giúp chọn phương tiện hợp với điều kiện thiết bị và tài chính.</p>
<h3>3. Theo phương thức tác động</h3>
<p>Nó được dùng như thế nào trong buổi học?</p>
<ul><li>Độc lập: dùng riêng, không cần phương tiện khác. Ví dụ sách, khóa tự học.</li><li>Tích hợp: đưa vào trong bài giảng của giáo viên. Ví dụ đoạn video thầy chiếu ở phút thứ 10.</li><li>Kết hợp: dùng cùng các phương tiện khác. Ví dụ sách giáo khoa đi với phần mềm mô phỏng.</li></ul>
<p>Lưu ý: vở ghi 2025 ghi hơi khác, “tích hợp” là dùng nhiều phương tiện cùng lúc, “kết hợp” là dùng xen kẽ. Trang này theo định nghĩa trong bài giảng. Trong bài thi, hãy viết định nghĩa của bạn ra trước rồi mới xếp loại, như vậy cách nào cũng có căn cứ.</p>
<h3>4. Theo cách lưu trữ</h3>
<p>Tương tự (analog) như băng từ, phim nhựa, phim trong: chất lượng giảm khi sao chép, khó tìm kiếm. Số (digital) như tệp video, slide: lưu dễ, sao chép không giảm chất lượng, có tính tương tác, dễ kết hợp.</p>
<h3>5. Theo trình độ phát triển tư duy</h3>
<p>Dựa vào hình nón tư duy của Edgar Dale. Từ đáy lên đỉnh, người học đi từ hiện thực cụ thể tới ký hiệu trừu tượng. Ba loại phương tiện đều là “vật thay thế hiện thực”:</p>
<div data-fig="non"></div>
<ul><li>Định hướng hành động: người học làm thử trên đó. Ví dụ mô phỏng, thí nghiệm, trò chơi.</li><li>Hình tượng: người học quan sát, cảm nhận. Ví dụ tranh, phim, âm thanh.</li><li>Biểu tượng: người học đọc hiểu ký hiệu. Ví dụ chữ, công thức, sơ đồ.</li></ul>
<h3>Ví dụ mẫu: đoạn video thầy chiếu trong giờ học</h3>
<p>Ký hiệu: kết hợp hình ảnh, âm thanh, có thể có chữ, tức đa phương tiện. Tạo dựng và trình diễn: cao cấp, vì quay dựng cần máy quay, xem cần máy tính. Tác động: tích hợp, vì nằm trong bài giảng của thầy. Lưu trữ: số, vì là tệp trên máy tính. Tư duy: hình tượng, vì người học quan sát chứ không thao tác. Mỗi dòng đều có chữ “vì”, đó là chỗ ăn điểm.</p>`,
thi:'Luôn viết đủ năm tiêu chí, mỗi tiêu chí một dòng: xếp loại gì, vì sao. Nếu một thứ rơi vào hai loại, nói rõ trong tình huống nào.',
tn:[['Sách giáo khoa in là phương tiện loại nào theo cách tạo dựng và trình diễn?',['Thứ cấp','Sơ cấp','Cao cấp','Không xếp được'],'In cần thiết bị, đọc không cần: một khâu trong hai.'],
['Bài mô phỏng mạch điện học sinh tự lắp trên máy thuộc loại nào theo trình độ tư duy?',['Định hướng hành động','Hình tượng','Biểu tượng','Hiện thực'],'Người học được hành động thử nghiệm trên vật thay thế.'],
['Video thầy chiếu giữa bài giảng là phương tiện gì theo phương thức tác động?',['Tích hợp','Độc lập','Kết hợp','Sơ cấp'],'Nó được đưa vào trong bài giảng của giáo viên.'],
['Ở đỉnh hình nón của Dale là gì?',['Ký tự, ngôn ngữ, biểu tượng','Đối tượng thực tế','Thí nghiệm','Phim ảnh'],'Càng lên cao càng trừu tượng.'],
['Ưu điểm nào là của phương tiện số so với tương tự?',['Sao chép nhiều lần không giảm chất lượng','Không cần thiết bị để xem','Luôn rẻ hơn','Không cần bản quyền'],'Băng từ sao chép nhiều lần thì hình và tiếng kém đi.'],
['Khi ghép chữ, hình, tiếng vào một phương tiện, cần xác định điều gì?',['Loại ký hiệu nào mang thông tin chính','Loại nào đẹp nhất','Dung lượng tệp','Hãng phần mềm'],'Từ đó phương tiện mới có chức năng định hướng.'],
['Khi một phương tiện kết hợp nhiều loại ký hiệu, thầy dặn cần xác định điều gì?',['Ký hiệu nào mang thông tin chính, giữ chức năng định hướng','Ký hiệu nào đẹp nhất','Ký hiệu nào rẻ nhất','Ký hiệu nào mới nhất'],'Các ký hiệu còn lại hỗ trợ cho ký hiệu chính.'],
['Hệ quả của việc dùng phương tiện cao cấp là gì?',['Phụ thuộc nhiều vào thiết bị và khả năng tài chính','Không cần giáo viên','Không lưu trữ được','Chỉ dùng được cho môn Tin học'],'Cả khâu tạo dựng và trình bày đều cần thiết bị.']]},
{n:4,ten:'Phương tiện trong mô hình dạy học và ngôn ngữ',ng:'Bài giảng 1.4, 1.5',cau:'n13',
y:'Mô hình nào cũng đặt phương tiện vào mối quan hệ qua lại với mục tiêu, nội dung, phương pháp và người học.',
than:`<h3>Năm mô hình, mỗi mô hình một câu</h3>
<ul><li><b>Heimann và Schulz</b> (lý thuyết học tập): giờ học có bốn quyết định tác động qua lại là mục tiêu, nội dung, phương pháp, phương tiện. Chúng chịu ảnh hưởng của điều kiện con người, văn hóa, xã hội và lại tạo ra tác dụng lên chính con người, văn hóa, xã hội.</li>
<li><b>Frank, 1967</b> (lý thuyết thông tin): dạy học trả lời các câu hỏi, và phương tiện trả lời câu “bằng cái gì”.</li>
<li><b>Von Cube, 1982</b> (điều khiển học): dạy học là vòng điều khiển kín. Đặt mục tiêu, người dạy lập kế hoạch, tác động qua con người và phương tiện, kiểm tra kết quả rồi điều chỉnh.</li>
<li><b>Hortsch</b>: có hai cặp chủ thể và khách thể. Giáo viên tác động tới người học; người học lại là chủ thể tác động tới đối tượng nhận thức.</li>
<li><b>Ihbe, 1982</b> (định hướng hoạt động): phương tiện phục vụ cả việc dạy của thầy lẫn việc học của trò, thay thế hoặc phản ánh hiện thực.</li></ul>
<h3>Bảy câu hỏi khi chuẩn bị dạy</h3>
<p>Từ mô hình của Frank và chương 3, bạn có bộ câu hỏi dùng cho rất nhiều đề:</p>
<div class="scroll"><table><tbody><tr><td>Cái gì</td><td>Nội dung</td></tr><tr><td>Để làm gì</td><td>Mục tiêu</td></tr><tr><td>Cho ai</td><td>Người học</td></tr><tr><td>Như thế nào</td><td>Phương pháp, hình thức tổ chức</td></tr><tr><td>Bằng cái gì</td><td>Phương tiện</td></tr><tr><td>Ở đâu</td><td>Địa điểm, điều kiện</td></tr><tr><td>Khi nào</td><td>Thời gian</td></tr></tbody></table></div>
<p>Ý chung của năm mô hình: không có phương tiện tốt hay xấu tách rời. Đổi mục tiêu hoặc đổi người học thì phương tiện phải đổi theo. Đây cũng là gốc của câu hỏi “căn cứ lựa chọn phương tiện” ở bài 9.</p>
<h3>Học và dạy được hiểu thế nào</h3>
<p>Học là quá trình xử lý tích cực thông tin, dẫn tới thay đổi tương đối lâu dài trong hành vi hoặc hiểu biết. Dạy là chuẩn bị những điều kiện thuận lợi nhất để việc học thành công, chứ không chỉ là nói cho trò nghe.</p>
<h3>Ngôn ngữ trong dạy học</h3>
<p>Theo nghĩa hẹp, ngôn ngữ là nói và viết, dùng theo quy tắc về cú pháp, ngữ nghĩa và tính thực tế. Theo nghĩa rộng có năm loại: nói, viết (truyền thông bằng lời); tranh ảnh, cơ thể, trang phục (truyền thông phi ngôn ngữ). Ngôn ngữ biểu tượng nằm giữa hai nhóm.</p>
<p>Ký hiệu có bốn chức năng. Lấy cái cây làm ví dụ: mô tả (“đây là cái cây”), ý nghĩa (“cây là thực vật thân gỗ…”), biểu cảm (“cây này đẹp quá”), thông báo hay kêu gọi (“hãy bảo vệ cây xanh”).</p>
<p><b>Tập hợp ký hiệu dùng chung:</b> hai người chỉ hiểu nhau ở phần ký hiệu cả hai cùng biết. Thầy dùng thuật ngữ trò chưa học thì thông tin không đến nơi. Muốn dạy được phải bắt đầu từ vùng chung đó rồi mở rộng dần.</p>`,
thi:'Đề các năm trước chưa hỏi trực tiếp phần này, nhưng bảy câu hỏi và ý “bốn thành tố tác động qua lại” dùng để mở bài hoặc lập luận cho hầu hết các câu.',
tn:[['Trong mô hình của Frank, phương tiện trả lời câu hỏi nào?',['Dạy học bằng cái gì','Dạy học để làm gì','Dạy học ở đâu','Dạy học cho ai'],'Để làm gì là mục tiêu, ở đâu là điều kiện, cho ai là người học.'],
['Bốn yếu tố tác động qua lại trong mô hình Heimann và Schulz là gì?',['Mục tiêu, nội dung, phương pháp, phương tiện','Thầy, trò, trường, lớp','Công cụ, phương tiện, trình diễn, đánh giá','Nói, viết, hình ảnh, cơ thể'],'Đây là bốn quyết định của giờ học.'],
['Mô hình nào coi dạy học là vòng điều khiển có phản hồi?',['Von Cube','Frank','Hortsch','Heimann và Schulz'],'Von Cube dựa trên điều khiển học.'],
['Thầy gật đầu khích lệ khi trò trả lời. Đó là loại ngôn ngữ gì?',['Ngôn ngữ cơ thể, phi ngôn ngữ','Ngôn ngữ nói','Ngôn ngữ biểu tượng','Ngôn ngữ viết'],'Điệu bộ, cử chỉ thuộc truyền thông phi ngôn ngữ.'],
['“Hãy bảo vệ cây xanh” thể hiện chức năng nào của ký hiệu?',['Thông báo, kêu gọi','Mô tả','Ý nghĩa','Biểu cảm'],'Nó đề cập đến một việc cần người nghe thực hiện.']]},
{n:5,ten:'Máy tính như đối tượng học và như giáo viên',ng:'Bài giảng 2.1, 2.2',cau:'n10',
y:'Máy tính có thể là thứ để học, có thể dẫn dắt người học từng bước, hoặc tạo môi trường để người học tự điều khiển.',
than:`<h3>Bức tranh chung của chương 2</h3>
<p>Có bốn nhóm chức năng: đối tượng nhận thức; điều khiển việc học; công cụ (gồm sáu loại nhỏ ở bài 7 và 8); và tổng hợp. Các chức năng này hay đan xen, nên khi gặp tình huống bạn nên chọn một hoặc hai chức năng chính để phân tích sâu, các chức năng còn lại nhắc ngắn.</p>
<h3>Chức năng đối tượng nhận thức</h3>
<p>Khi học tin học, máy tính chính là thứ cần học. Có hai hướng: học cấu tạo thì đi từ tổng thể tới chi tiết; học cách dùng thì đi từ vấn đề cụ thể tới cái hệ thống, tổng quát. Ví dụ học Excel bắt đầu từ bài tính bảng lương rồi mới rút ra quy tắc chung về hàm.</p>
<h3>Điều khiển từ bên ngoài</h3>
<p>Người học muốn có người dẫn dắt khi tự học. Phần mềm dạy học (CBT) đã định sẵn mục tiêu, nội dung và cách học; người học không tự thay đổi được. Có hai cấu trúc:</p>
<p><b>Tuyến tính (Skinner):</b> ai cũng đi đúng một đường.</p>
<div data-flow="Đưa thông tin|Câu hỏi, bài tập|Trả lời|Nhận xét|Thông tin mới"></div>
<p><b>Phân nhánh (Crowder):</b> bước tiếp theo khác nhau tùy người. Có ba mức, càng về sau càng thông minh:</p>
<ul><li>Theo kết quả: lưu giữ, so sánh, quyết định. Chỉ nhìn đúng hay sai.</li><li>Theo quá trình: lưu giữ, kết hợp, quyết định. Xem thêm thời gian làm, số lỗi, số lần xin trợ giúp.</li><li>Theo mô hình: lưu giữ, xây dựng mô hình người học, quyết định. Dùng cả dữ liệu quá khứ lẫn hiện tại.</li></ul>
<h3>Ba loại chương trình dạy học</h3>
<ul><li>Luyện tập, kiểm tra: chuỗi bài tập có phản hồi, hợp với học từ vựng, tính toán.</li><li>Tutorial: dạy kiến thức mới, theo quan điểm sư phạm rõ ràng, có menu, từ điển, bài kiểm tra cuối.</li><li>Hệ thống giảng dạy thông minh (ITS): dùng trí tuệ nhân tạo và mô hình người học; không đưa ngay lời giải mà đặt câu hỏi gợi ý. Gồm bốn thành phần: kiến thức, đối thoại với người học, giảng dạy, giao tiếp.</li></ul>
<p>Bài kiểm tra trong chương trình có hai dạng: có sẵn đáp án (đúng sai, trắc nghiệm, sắp xếp, đánh dấu) và trả lời tự do (điền khuyết, viết, vẽ).</p>
<h3>Tự điều khiển</h3>
<p>Người học tự đặt mục tiêu, chọn nội dung và phương pháp. Máy tính cung cấp <b>môi trường học tập điện tử</b> với bảy thành phần: modul nội dung, modul sư phạm, mô hình mô phỏng, từ điển tra cứu, công cụ làm việc, thành phần định hướng, cặp sách cá nhân.</p>
<p>So sánh nhanh: điều khiển từ ngoài hợp với người mới, dễ kiểm soát nhưng gò bó. Tự điều khiển hợp với người đã có nền và kỷ luật, phát huy chủ động nhưng dễ lạc hướng, bỏ dở.</p>`,
thi:'Nhận ra tình huống: phần mềm quyết định bước tiếp theo là điều khiển từ bên ngoài; người học tự chọn học gì, lúc nào là tự điều khiển. Khóa học trên LMS thường có cả hai.',
tn:[['Cấu trúc chương trình của Skinner là gì?',['Tuyến tính, theo từng bước','Phân nhánh','Mạng','Modul'],'Crowder mới là phân nhánh.'],
['Phần mềm tính cả thời gian làm bài và số lần xin gợi ý để chọn bài tiếp theo. Đó là phân nhánh theo gì?',['Quá trình','Kết quả','Mô hình','Nội dung'],'Theo mô hình thì phải xây dựng mô hình người học từ dữ liệu quá khứ và hiện tại.'],
['Điểm khác của ITS so với Tutorial thường là gì?',['Dựa trên mô hình người học và đặt câu hỏi gợi ý thay vì đưa ngay lời giải','Không có nội dung','Chỉ có trắc nghiệm','Không cần máy tính'],'ITS đặt nỗ lực giải quyết vấn đề của người học vào trung tâm.'],
['Thành phần nào lưu thông tin riêng của từng người trong môi trường học tập điện tử?',['Cặp sách cá nhân','Từ điển tra cứu','Modul nội dung','Mô hình mô phỏng'],'Cặp sách cá nhân lưu nội dung, kết quả học của từng người.'],
['Học Word để biết soạn văn bản: máy tính đang ở chức năng nào?',['Đối tượng nhận thức','Điều khiển','Tổ chức','Liên lạc'],'Phần mềm chính là thứ cần học.']]},
{n:6,ten:'Bốn lý thuyết học tập đằng sau phần mềm',ng:'Vở ghi 2025, mục 2; bài giảng nhắc rải rác',cau:'c9',
y:'Mỗi lý thuyết trả lời khác nhau câu hỏi “học là gì”, từ đó sinh ra kiểu phần mềm và kiểu đánh giá khác nhau.',
than:`<p class="bs">Bài giảng nhắc tới tâm lý học hành vi, tâm lý học tư duy và thuyết kiến tạo (gọi là “thuyết xây dựng”) nhưng không trình bày thành mục riêng. Đề 2023 lại hỏi thẳng về kiến tạo, vở ghi 2025 liệt kê cả bốn. Slide của thầy có Pavlov, Skinner và <b>bảng so sánh ba thuyết</b> (ở cuối bài này): học kỹ bảng đó trước. Phần giải thích từng thuyết là soạn bổ sung. Riêng thuyết kết nối không có trong slide, chỉ có trong vở ghi, nên đọc sau cùng.</p>
<h3>Hành vi (Behaviorism): Pavlov, Skinner</h3>
<p>Học là thay đổi hành vi quan sát được, hình thành qua kích thích, phản ứng và củng cố. Phần mềm vì thế chia nhỏ bài, hỏi liên tục, khen ngay khi đúng, sửa ngay khi sai, lặp lại nhiều lần. Ví dụ luyện từ vựng, luyện gõ phím. Đánh giá bằng số câu đúng. Hạn chế: dễ thành học máy móc, ít phát triển tư duy.</p>
<h3>Nhận thức (Cognitivism): Piaget, Bruner, Gagné</h3>
<p>Học là quá trình xử lý thông tin bên trong đầu: chú ý, mã hóa, lưu vào trí nhớ dài hạn, lấy ra dùng. Phần mềm chú trọng cách trình bày: chia khối thông tin, dùng sơ đồ, gợi lại kiến thức cũ, tránh quá tải. Đánh giá bằng việc hiểu, giải thích, giải quyết vấn đề.</p>
<h3>Kiến tạo (Constructivism): Piaget, Vygotsky</h3>
<p>Tri thức không chuyển nguyên từ thầy sang trò. Mỗi người tự dựng tri thức từ trải nghiệm và hiểu biết sẵn có, qua hành động và tương tác xã hội. Người học là trung tâm, thầy là người thiết kế môi trường và hỗ trợ.</p>
<p>Khi xây chương trình dạy học theo kiến tạo:</p>
<ul><li>Bắt đầu từ vấn đề thực, gần với kinh nghiệm người học.</li><li>Cho người học làm: mô phỏng, thí nghiệm ảo, dự án.</li><li>Cho nhiều con đường: siêu liên kết, tự chọn thứ tự.</li><li>Cho trao đổi: nhóm, diễn đàn, phản biện.</li><li>Hỗ trợ vừa sức rồi giảm dần, theo ý “vùng phát triển gần” của Vygotsky.</li><li>Đánh giá quá trình: sản phẩm, hồ sơ học tập, tự đánh giá.</li></ul>
<p>Hạn chế: tốn thời gian, người học yếu dễ lạc hướng, khó đánh giá đồng loạt. Bài giảng cũng nhắc: chỉ có siêu phương tiện thì chưa đủ, phải kèm biện pháp sư phạm như dạy học nêu vấn đề.</p>
<h3>Kết nối (Connectivism): Siemens, Downes</h3>
<p>Trong thời đại mạng, tri thức nằm trong các mạng lưới người và nguồn tin. Học là tạo và duy trì kết nối, biết tìm ở đâu, chọn nguồn nào. Phần mềm: MOOC, cộng đồng học tập, mạng xã hội, kho học liệu mở. Đánh giá bằng khả năng tìm, chọn lọc, chia sẻ và đóng góp.</p>
<h3>Cùng một bài, bốn cách thiết kế</h3>
<p>Bài “Định luật Ôm”. Hành vi: 20 câu tính nhanh có chấm ngay. Nhận thức: sơ đồ so sánh dòng điện với dòng nước, ví dụ giải mẫu. Kiến tạo: tự lắp mạch trên mô phỏng, đo rồi tự rút ra công thức. Kết nối: tìm và so sánh các thí nghiệm trên mạng, thảo luận trong nhóm mở.</p>
<h3>Bảng so sánh ba thuyết của thầy</h3>
<div class="scroll"><table><thead><tr><th></th><th>Hành vi</th><th>Nhận thức</th><th>Kiến tạo</th></tr></thead><tbody>
<tr><td>Bộ não</td><td>Nơi lưu trữ, bị động</td><td>Thiết bị xử lý thông tin</td><td>Hệ thống thông tin khép kín</td></tr>
<tr><td>Tri thức được</td><td>Xếp lớp</td><td>Xử lý</td><td>Tự xây dựng</td></tr>
<tr><td>Tri thức là</td><td>Mối quan hệ riêng lẻ giữa đầu ra và đầu vào</td><td>Quá trình xử lý thích hợp bên trong</td><td>Thứ dùng được trong một tình huống</td></tr>
<tr><td>Mục tiêu học</td><td>Trả lời đúng câu hỏi</td><td>Tìm ra phương pháp đúng để giải quyết vấn đề</td><td>Quản lý những tình huống phức hợp</td></tr>
<tr><td>Mô hình</td><td>Tác động, phản xạ</td><td>Giải quyết vấn đề</td><td>Kiến tạo, xây dựng</td></tr>
<tr><td>Chiến lược</td><td>Dạy học</td><td>Quan sát, giúp đỡ</td><td>Hợp tác</td></tr>
<tr><td>Vai trò giáo viên</td><td>Trung tâm, có quyền quyết định</td><td>Tutor</td><td>Tư vấn, trợ giúp</td></tr></tbody></table></div>
<p>Cách nhớ: đọc bảng theo cột như kể chuyện. Hành vi: thầy rót vào, trò trả lời đúng. Nhận thức: trò xử lý, thầy đỡ. Kiến tạo: trò tự xây cùng bạn, thầy tư vấn.</p>`,
thi:'Đề 2023: nêu và phân tích vai trò của kiến tạo trong xây dựng chương trình dạy học. Năm nay có thể đổi sang lý thuyết khác, nên học theo một dàn chung: quan niệm về học, vai trò thầy và trò, phần mềm trông thế nào, đánh giá ra sao, hạn chế.',
tn:[['“Người học tự dựng tri thức từ trải nghiệm của mình” là quan điểm nào?',['Kiến tạo','Hành vi','Kết nối','Điều khiển học'],'Đây là ý lõi của constructivism.'],
['Ứng dụng luyện từ vựng cho điểm thưởng ngay khi đúng dựa chủ yếu trên thuyết nào?',['Hành vi','Kiến tạo','Kết nối','Nhận thức'],'Kích thích, phản ứng, củng cố tức thì.'],
['Tránh nhồi quá nhiều chữ và hình trên một slide là vận dụng thuyết nào?',['Nhận thức','Hành vi','Kết nối','Kiến tạo'],'Nó liên quan tới giới hạn xử lý thông tin của trí nhớ.'],
['Vai trò của giáo viên trong dạy học kiến tạo là gì?',['Thiết kế môi trường, hướng dẫn, hỗ trợ','Nguồn tri thức duy nhất','Người chấm điểm','Không cần giáo viên'],'Người học là trung tâm nhưng vẫn cần hỗ trợ vừa sức.'],
['MOOC có cộng đồng thảo luận mở gần nhất với lý thuyết nào?',['Kết nối','Hành vi','Điều khiển học','Thông tin'],'Tri thức nằm trong mạng lưới người và nguồn tin.'],
['Theo bảng của thầy, giáo viên trong thuyết kiến tạo có vai trò gì?',['Tư vấn, trợ giúp','Trung tâm, có quyền quyết định','Người giám sát thi cử','Không có vai trò'],'Hành vi: trung tâm. Nhận thức: tutor. Kiến tạo: tư vấn, trợ giúp.'],
['Thuyết nào coi bộ não là thiết bị xử lý thông tin?',['Nhận thức','Hành vi','Kiến tạo','Không thuyết nào'],'Hành vi coi là nơi lưu trữ bị động, kiến tạo coi là hệ thống thông tin khép kín.']]},
{n:7,ten:'Công cụ minh họa và mô phỏng',ng:'Bài giảng 2.3.1, 2.3.2',cau:'c1',
y:'Video cho thấy hiện thực, hoạt hình cho thấy bản chất, mô phỏng cho phép tác động và thử nghiệm.',
than:`<h3>Công cụ minh họa và trình diễn thông tin</h3>
<p><b>Chữ kết hợp hình.</b> Từ một slide đơn, tới bộ slide giúp tư duy liên tục, tới siêu văn bản. Siêu văn bản gồm các nút thông tin nối nhau bằng siêu liên kết, đọc không theo thứ tự, có ba cấu trúc: tuyến tính, thứ bậc, mạng. Thêm âm thanh, video, hoạt hình thì gọi là siêu phương tiện.</p>
<p><b>Video.</b> Ghi lại sự việc có thật mà máy quay được. Dùng để giới thiệu đối tượng, tăng trực quan, tạo hứng thú.</p>
<p><b>Hoạt hình.</b> Do người vẽ ra, dùng khi không thể quay phim được, vì quá trình:</p>
<ul><li>quá nhanh (truyền dữ liệu) hoặc quá chậm (lục địa trôi);</li><li>quá nhỏ (điện tử) hoặc quá lớn (hành tinh);</li><li>không quan sát được (bên trong động cơ diesel) hoặc đã qua (máy hơi nước thế kỷ 18);</li><li>mô hình chức năng không thể hiện đủ thông tin.</li></ul>
<p>Hoạt hình đơn giản hơn thực tế nhưng giữ được bản chất. Kết hợp video với hoạt hình thì người học đi từ hiện tượng tới bản chất, đúng con đường trừu tượng hóa. Tất cả thể hiện <b>nguyên tắc trực quan</b> trong dạy học.</p>
<h3>Mô phỏng</h3>
<blockquote>Mô phỏng là thực nghiệm quan sát được và điều khiển được trên mô hình của đối tượng khảo sát.</blockquote>
<p>Nó là con đường nghiên cứu thứ ba, bên cạnh lý thuyết và thực nghiệm trên vật thật. Dùng khi <b>không thể, không cần hoặc không nên</b> thực nghiệm trên vật thật. Ví dụ: phản ứng hạt nhân (không thể), tập lái máy bay buổi đầu (không nên).</p>
<p>Trong dạy học nó phục vụ hai mục tiêu: tạo năng lực (luyện kỹ năng) và tạo nhận thức (kiểm chứng kiến thức).</p>
<div data-flow="Vấn đề nghiên cứu|Mô tả chính xác|Xây dựng mô hình|Mô phỏng trên mô hình|Nhận xét, đánh giá" data-cap="Các bước của phương pháp mô hình, hình 2.9. Chưa đạt thì quay lại sửa mô hình."></div>
<p>Ba loại thường gặp: mô phỏng vật lý (máy bay thu nhỏ trong hầm gió), mô phỏng tương tác (buồng lái máy bay), mô phỏng trên máy tính (phần mềm, rẻ, dùng mọi nơi). Slide của thầy còn chia “live” (diễn tập thật) và “virtual” (cabin tập lái ô tô, ứng dụng thực tế tăng cường, thế giới ảo).</p>
<h3>Mô hình</h3>
<p>Mô hình thay thế đối tượng thật, giữ những thuộc tính bản chất, luôn đơn giản hơn và không phải là đối tượng thật. Theo lý thuyết xây dựng có bốn loại: trích mẫu, đồng dạng, tương tự, toán học. Theo mức trừu tượng: vật thật, mô hình chức năng, mô hình máy tính.</p>
<p>Hai kiểu phân tích: <b>hộp đen</b> chỉ quan tâm đầu vào và đầu ra (tập lái ô tô), <b>hộp trắng</b> nghiên cứu cả quy luật bên trong (mạch điện tử).</p>
<p>Bốn lưu ý: luôn kết hợp học trên mô hình với vật thật; tạo mô hình có ý thức; mô hình phải “trong suốt”; không quá tin vào mô hình.</p>
<h3>Máy tính giúp mô phỏng những gì</h3>
<p>Tính toán nhanh mô hình phức tạp; hiển thị trực quan; đổi thông số và lặp lại nhiều lần; chạy nhanh, chậm hoặc theo thời gian thực; an toàn, rẻ; phổ biến qua mạng. Phần mềm: Multisim, CircuitMaker cho điện tử, SolidWorks cho cơ khí; PhET cho vật lý, hóa học phổ thông.</p>
<h3>Siêu văn bản và siêu phương tiện</h3>
<p>Gồm các <b>nút</b> (node, chứa thông tin) và các <b>liên kết</b> (link, nối các nút). Siêu phương tiện (Hypermedia) = đa phương tiện (Multimedia) + siêu văn bản (Hypertext). Ba cấu trúc: trình tự, mạng, thứ bậc.</p>
<p>Lý do dùng trong dạy học, theo ba mặt của thầy: <b>lý luận dạy học</b> (mô tả được đối tượng có cấu trúc phức tạp, nối nhiều ngành); <b>người học</b> (hợp với tư duy linh hoạt, hỗ trợ học chủ động, khám phá); <b>công nghệ</b> (dễ xây dựng, kết nối được các hệ thống tri thức, dữ liệu khác nhau).</p>
<p>Hai khó khăn cho người học: <b>mất phương hướng</b>, không biết mình đang ở đâu; <b>quá tải tri thức</b>, vừa hiểu nội dung vừa phải quyết định đi đâu tiếp. Cách khắc phục: sơ đồ định hướng, nút quay lại, đường đi gợi ý sẵn, nhiệm vụ tìm kiếm rõ ràng.</p>`,
thi:'Đề 2023 hỏi vai trò của mô phỏng, ví dụ cụ thể, và máy tính trợ giúp thế nào. Đừng quên nói hạn chế và cách khắc phục, đó là phần phân tích.',
tn:[['Khi nào nên dùng hoạt hình thay video?',['Khi quá trình không thể quay được, ví dụ chuyển động của điện tử','Khi muốn ghi lại phỏng vấn','Khi có sẵn máy quay','Khi cần hình ảnh thật'],'Hoạt hình dùng cho cái quá nhanh, chậm, nhỏ, lớn, bị che khuất hoặc đã qua.'],
['Mô phỏng khác xem phim ở điểm cốt lõi nào?',['Người học điều khiển được','Có âm thanh','Có màu','Dài hơn'],'Định nghĩa: quan sát được và điều khiển được.'],
['Phần mềm tập lái ô tô không cần giải thích động cơ. Đó là phân tích kiểu gì?',['Hộp đen','Hộp trắng','Trích mẫu','Đồng dạng'],'Chỉ quan tâm quan hệ đầu vào và đầu ra.'],
['Câu nào SAI về mô hình?',['Mô hình phức tạp hơn đối tượng thật','Mô hình thay thế đối tượng thật','Mô hình giữ thuộc tính bản chất','Mô hình không phải đối tượng thật'],'Mô hình luôn đơn giản hơn.'],
['Siêu phương tiện là gì?',['Siêu văn bản mở rộng với âm thanh, hình động, video','Văn bản rất dài','Màn hình cỡ lớn','Phim có phụ đề'],'Hypermedia bằng Hypertext cộng Multimedia.'],
['Máy bay thu nhỏ đặt trong hầm gió là loại mô phỏng nào?',['Mô phỏng vật lý','Mô phỏng trên máy tính','Mô phỏng tương tác','Hoạt hình'],'Mô hình là vật thật thu nhỏ, luồng gió là thật.'],
['Hai vấn đề học tập khi dùng siêu văn bản là gì?',['Mất phương hướng và quá tải tri thức','Thiếu hình và thiếu tiếng','Đắt và chậm','Khó in và khó đọc'],'Khắc phục bằng sơ đồ định hướng, đường đi gợi ý sẵn.'],
['Trong ví dụ động cơ điện của thầy, hoạt hình dùng để cho thấy gì?',['Dòng điện ba pha đi thế nào, phần bản chất','Màu sơn của động cơ','Tay người bấm nút','Tiếng ồn khi chạy'],'Video cho thấy hiện thực, hoạt hình cho thấy bản chất.']]},
{n:8,ten:'Liên lạc, lưu trữ, sắp xếp, tổ chức',ng:'Bài giảng 2.3.3 đến 2.4',cau:'n15',
y:'Bốn chức năng công cụ còn lại giúp người dạy và người học kết nối, tìm dữ liệu, lắp ghép bài học và quản lý khóa học.',
than:`<h3>Công cụ thông tin liên lạc</h3>
<p>Phục vụ học tập cộng tác. Cần phân biệt hai kiểu:</p>
<ul><li>Đồng bộ: hai bên có mặt cùng lúc. Chat, họp trực tuyến. Phản hồi ngay nhưng phải hẹn giờ.</li><li>Không đồng bộ: gửi lúc này, trả lời lúc khác. E-mail, diễn đàn. Có thời gian suy nghĩ nhưng phản hồi chậm.</li></ul>
<p>Sáu yếu tố của học cộng tác: phụ thuộc lẫn nhau tích cực, trách nhiệm cá nhân và tập thể, xử lý công việc theo nhóm, kỹ năng giao tiếp xã hội, tương tác trực tiếp, tương tác gián tiếp qua máy tính.</p>
<p>Thầy phân biệt hai chữ “nhóm”: <b>Group</b> có số người bất kỳ, không đồng nhất, tồn tại ngắn; <b>Team</b> có 4 đến 6 người, đồng nhất cao, tồn tại lâu dài.</p>
<p><b>Kỹ thuật mảnh ghép:</b> mỗi người trong nhóm nhận một chủ đề, những người cùng chủ đề họp thành nhóm chuyên môn, sau đó về nhóm cũ giảng lại. Thiếu một người là nhóm thiếu một mảnh.</p>
<h3>Công cụ lưu trữ và cung cấp thông tin</h3>
<p><b>Ngân hàng dữ liệu</b> là kho thông tin tìm kiếm được, làm giàu nội dung giờ học. <b>Hệ chuyên gia</b> lưu tri thức dưới dạng luật “nếu A thì B”, có thể đối thoại để tìm câu trả lời, là nền cho hệ thống giảng dạy thông minh.</p>
<h3>Công cụ thiết kế, sắp xếp</h3>
<p>Hỗ trợ giáo viên ở hai giai đoạn: chuẩn bị bài (soạn văn bản, đồ họa, slide, hoạt hình, mô phỏng) và lên lớp (tích hợp, trình diễn).</p>
<p>Điểm hay bị hỏi là <b>khả năng dùng lại</b>. Muốn dùng lại phải chia nội dung thành modul nhỏ và theo một chuẩn chung. Chuẩn SCORM quy định: các thành phần nhỏ nhất (asset: đoạn chữ, hình, tiếng) ghép thành đơn vị học tập SCO, nhiều SCO ghép thành khóa học. Tệp metadata mô tả từng modul để tìm và quản lý trong kho nội dung.</p>
<div data-flow="Asset (chữ, hình, tiếng)|SCO (đơn vị học tập)|Khóa học" data-cap="Nhờ metadata mà mỗi mảnh đều tìm lại được và lắp vào khóa khác."></div>
<p><b>CMS</b>, hệ thống quản lý nội dung: phần mềm đơn giản hóa việc thiết kế, kiểm tra, cung cấp và quản lý nội dung học trên mạng. Đặc điểm: tách nội dung khỏi cách thể hiện, quản lý theo thành phần, quản lý theo trình tự công việc.</p>
<h3>Công cụ tổ chức</h3>
<p>Bảo đảm các điều kiện khung: quản lý, lập kế hoạch, con người, cơ sở vật chất. <b>LMS</b>, hệ thống quản lý học tập, tự động hóa việc quản lý học tập, là trung tâm kết nối người dùng, nội dung và tổ chức. Các chức năng: quản lý vai trò và quyền, nội dung, tài nguyên, quá trình học, kỹ năng; giao tiếp; báo cáo; điều khiển; tư vấn; quảng bá. Có loại thương mại (CLIX, SABA, WebCT) và mã nguồn mở (Moodle, ILIAS, OLAT).</p>
<p><b>Bốn hình thức kỹ thuật của e-learning</b> (Dittler, 2003): CBT, học với phần mềm trên máy, không đồng bộ; WBT, học trên web, trực tuyến, có hỗ trợ đồng bộ và cộng tác; Virtual Seminar, hội thảo ảo, định hướng con người; E-learning Portal, cổng gộp cả ba kiểu trên.</p>
<p>Phân biệt cho nhanh: <b>CMS quản lý nội dung, LMS quản lý người học và quá trình học.</b></p>
<p><b>Cổng đào tạo điện tử</b> giới thiệu và cung cấp các khóa học. Lợi ích cho ba bên: người học tìm được thông tin khóa học; nhà cung cấp tăng cạnh tranh; nhà phát triển dùng chung hạ tầng.</p>
<h3>Chức năng tổng hợp</h3>
<p>Thực tế các chức năng được gộp trong một ứng dụng. Một khóa trên LMS vừa minh họa (video), vừa điều khiển (bài phải làm theo thứ tự), vừa liên lạc (diễn đàn), vừa lưu trữ (tài liệu), vừa tổ chức (danh sách lớp, báo cáo điểm).</p>`,
thi:'Đề 2021 cho tình huống khóa học trên LMS. Khi phân tích chức năng, gọi tên chức năng, chỉ ra thành phần nào của khóa học làm việc đó, và nó giúp gì cho người học.',
tn:[['Khác nhau chính giữa CMS và LMS?',['CMS quản lý nội dung, LMS quản lý người học và quá trình học','CMS trả phí, LMS miễn phí','CMS cho trò, LMS cho thầy','Không khác nhau'],'Nhiều hệ thống có cả hai, nhưng trọng tâm khác nhau.'],
['Diễn đàn thảo luận là truyền thông gì?',['Không đồng bộ','Đồng bộ','Một chiều','Phi ngôn ngữ'],'Đăng lúc này, trả lời lúc khác.'],
['Tệp metadata dùng để làm gì?',['Mô tả modul để tìm kiếm, quản lý, lắp ghép','Tăng chất lượng video','Chấm điểm','Chat'],'Đó là điều kiện để dùng lại nội dung.'],
['Theo SCORM, thành phần nhỏ nhất là gì?',['Asset','SCO','Khóa học','LMS'],'Asset ghép thành SCO, SCO ghép thành khóa học.'],
['Hệ chuyên gia lưu tri thức dưới dạng nào?',['Các luật “nếu A thì B”','Phim ngắn','Danh sách học viên','Bảng điểm'],'Tập hợp các luật tạo thành cơ sở tri thức.'],
['Moodle là gì?',['LMS mã nguồn mở','LMS thương mại','Phần mềm mô phỏng','Hệ chuyên gia'],'Cùng nhóm với ILIAS, OLAT.'],
['Theo thầy, Team khác Group ở điểm nào?',['Có 4 đến 6 người, đồng nhất cao, tồn tại lâu dài','Có số người bất kỳ và tan nhanh','Chỉ học trực tuyến','Không cần nhiệm vụ riêng'],'Group: số người bất kỳ, không đồng nhất, tồn tại ngắn.'],
['Trong kỹ thuật mảnh ghép, nhóm chuyên môn gồm những ai?',['Những người nhận cùng một chủ đề từ các nhóm khác nhau','Những người học giỏi nhất','Các giáo viên','Cả lớp'],'Thảo luận xong, mỗi người về nhóm cũ giảng lại chủ đề của mình.']]},
{n:9,ten:'Vòng đời: phát triển và lựa chọn',ng:'Bài giảng 3.1, 3.2',cau:'c3',
y:'Tìm cái có sẵn trước, chỉnh sửa nếu gần đúng, chỉ làm mới khi thật sự cần, và làm mới thì bắt đầu từ bản phác thảo.',
than:`<h3>Toàn cảnh vòng đời</h3>
<div data-flow="Bản phác thảo giảng dạy|Quyết định về phương tiện|Lựa chọn hoặc phát triển mới|Thử nghiệm, đánh giá|Ứng dụng|Loại bỏ"></div>
<p>Mọi thứ bắt đầu từ bản phác thảo quá trình dạy học, trả lời bảy câu hỏi ở bài 4. Từ đó mới quyết định: có cần phương tiện không, loại nào, dùng ra sao.</p>
<h3>Lưu đồ quyết định</h3>
<ol><li>Nhận biết yêu cầu và mô tả phương tiện mình cần.</li><li>Đã có sẵn chưa? Chưa thì đi tìm: kho của trường, nhà xuất bản, ngân hàng dữ liệu, Internet.</li><li>Tìm thấy: đặc điểm có phù hợp không? Phù hợp thì dùng. Gần phù hợp thì chỉnh sửa.</li><li>Không tìm thấy, hoặc chỉnh sửa tốn hơn làm mới: phát triển mới.</li><li>Quản lý, ứng dụng và thử nghiệm.</li></ol>
<p>Lý do của thứ tự này: làm mới tốn thời gian, công sức, tiền.</p>
<h3>Bốn mức phát triển</h3>
<ul><li>Phát triển mới: giải pháp trực quan mới, yếu tố mới, phương pháp mới.</li><li>Làm cho phù hợp: lấy cái sẵn có, bổ sung thành phần mới.</li><li>Chỉnh sửa: đổi hình thức, rút gọn phần không cần.</li><li>Theo nguyên lý: dùng phương tiện sẵn có đã qua chỉnh sửa, thay đổi (bảng 3.5 ghi rất ngắn).</li></ul>
<h3>Quy trình phát triển mới</h3>
<p><b>Phác thảo</b> cho ra bản phác thảo, kịch bản. <b>Thiết kế</b> cho ra các bản thiết kế thử. <b>Xây dựng hoàn thiện</b> cho ra phương tiện dùng được. Thử nghiệm diễn ra thường xuyên trong suốt quá trình, rồi thử tổng thể ở cuối.</p>
<p>Thầy còn đưa mô hình <b>ADDIE</b> năm bước: phân tích, thiết kế, phát triển, triển khai, đánh giá. Phác thảo nằm trong hai bước đầu, xây dựng là bước phát triển.</p>
<p>Các lưu ý về bản phác thảo: càng kỹ thì làm càng thuận; phải rõ đến mức nhà sản xuất nào cũng làm được; mọi ý về thiết kế, tác dụng, tình huống sử dụng phải có tính sư phạm. Trước khi làm trên máy, kiểm tra lại: phác thảo đủ chi tiết chưa, định dạng và phần mềm đã chọn chưa, nguyên liệu đã đủ và sắp xếp chưa.</p>
<h3>Căn cứ lựa chọn phương tiện</h3>
<p>Bài giảng không gom thành một danh sách, dưới đây là danh sách ghép từ mục 1.3, 1.4, 3.1 và 3.2:</p>
<ol><li>Mục tiêu dạy học: cần biết, hiểu hay làm được?</li><li>Nội dung: có quá trừu tượng, nguy hiểm, khó quan sát không?</li><li>Người học: trình độ, kinh nghiệm, số lượng.</li><li>Phương pháp và hình thức tổ chức: giảng giải, nhóm, tự học.</li><li>Điều kiện thực tế: thiết bị, mạng, phòng học, thời gian, tài chính, kỹ năng của giáo viên.</li><li>Chất lượng của chính phương tiện: đúng chuyên môn, hợp sư phạm, ổn định kỹ thuật, có thể chỉnh sửa, bản quyền rõ.</li></ol>
<h3>Lựa chọn diễn ra lúc nào</h3>
<p><b>Trước giờ học</b>, khi chuẩn bị: dựa trên bản phác thảo quá trình giảng dạy. Đây là cách thông thường. <b>Ngay trong giờ học</b>: dựa trên tình huống sư phạm nảy sinh. Trước đây khó làm vì không có sẵn phương tiện thay thế. Nay phương tiện đã số hóa, lưu trong ngân hàng dữ liệu, phòng học có mạng, giáo viên dùng môi trường dạy học điện tử để tìm và đổi ngay.</p>
<p>Ví dụ: đang giảng nhật thực bằng ảnh tĩnh, trò vẫn nhầm vị trí Mặt Trăng. Thầy mở kho của trường, chọn một mô phỏng 3D và chiếu luôn.</p>
<h3>Chọn công cụ, tìm phương tiện, thu hồi</h3>
<p><b>Ba tiêu chí chọn công cụ:</b> phù hợp, có sẵn, thành thạo. Thầy liệt kê theo việc: Word cho văn bản, Photoshop cho ảnh, PowerPoint và Animate cho slide, hoạt hình, Premiere Pro và CapCut cho video, iSpring và Storyline cho đa phương tiện.</p>
<p><b>Trước khi tìm</b> phải rõ: tìm cái gì (hình dung yêu cầu ban đầu), điều kiện ứng dụng sẵn có ra sao. <b>Trong khi tìm và chọn</b> phải rõ: chi phí (tài chính), yêu cầu về điều kiện ứng dụng (hạ tầng), chỉnh sửa và hỗ trợ được không (phiên bản, bản quyền).</p>
<p><b>Thu hồi</b> là khâu cuối của vòng đời: chọn lựa cái nào không dùng nữa, giải phóng, lưu trữ hoặc xóa bỏ.</p>`,
thi:'Đề 2023 cho 4 điểm: căn cứ lựa chọn, và lựa chọn diễn ra ở những giai đoạn nào khi có ICT. Hai giai đoạn trên là câu trả lời, ví dụ phải có cả hai.',
tn:[['Khi nào mới nên phát triển phương tiện mới?',['Khi không có sẵn cái phù hợp hoặc chỉnh sửa quá tốn kém','Luôn luôn','Khi có máy tính mạnh','Khi có nhiều thời gian rảnh'],'Chi phí làm mới cao nên đó là lựa chọn sau cùng.'],
['ICT làm thay đổi thời điểm lựa chọn thế nào?',['Có thể chọn ngay trong giờ học theo tình huống','Chỉ chọn trước một năm','Không cần chọn nữa','Học sinh chọn thay'],'Nhờ kho phương tiện số và mạng trong lớp học.'],
['Kết quả của bước phác thảo là gì?',['Bản phác thảo, kịch bản','Phương tiện hoàn chỉnh','Bản thiết kế thử 1 đến n','Báo cáo đánh giá'],'Bản thiết kế thử là kết quả của bước thiết kế.'],
['Một bản phác thảo tốt cần đạt điều gì?',['Nhà sản xuất nào cũng có thể dựa vào đó để làm','Chỉ tác giả hiểu','Càng ngắn càng tốt','Không cần mục tiêu sư phạm'],'Đó là lưu ý trong bài giảng mục 3.1.'],
['Lấy slide có sẵn, bỏ bớt phần thừa và đổi hình thức là mức phát triển nào?',['Chỉnh sửa','Phát triển mới','Làm cho phù hợp','Loại bỏ'],'Làm cho phù hợp là bổ sung thành phần mới.'],
['Ba tiêu chí chọn công cụ theo slide của thầy?',['Phù hợp, có sẵn, thành thạo','Đẹp, đắt, mới','Nhanh, nhiều, rẻ','Miễn phí, tiếng Việt, dễ cài'],'Áp dụng cho công cụ làm phương tiện, khác với căn cứ chọn phương tiện.'],
['ADDIE gồm năm bước nào theo thứ tự?',['Phân tích, thiết kế, phát triển, triển khai, đánh giá','Thiết kế, phân tích, đánh giá, phát triển, triển khai','Phác thảo, quay, dựng, xuất, chiếu','Tìm, chọn, sửa, dùng, bỏ'],'Hết vòng lại quay về phân tích để cải tiến.'],
['Câu hỏi nào cần làm rõ TRƯỚC khi tìm phương tiện?',['Tìm cái gì và điều kiện ứng dụng sẵn có','Chi phí phát sinh','Phiên bản và bản quyền','Yêu cầu hạ tầng của sản phẩm'],'Ba câu còn lại được hỏi trong khi tìm và chọn.']]},
{n:10,ten:'Thử nghiệm và đánh giá',ng:'Bài giảng 3.3',cau:'c6',
y:'Đánh giá để chắc rằng phương tiện đúng, hợp sư phạm, chạy ổn và thật sự giúp người học.',
than:`<h3>Bốn điều cần kết luận</h3>
<ol><li>Nội dung chuyên môn có chính xác, phù hợp người học không.</li><li>Thiết kế có hợp phương pháp sư phạm, đúng mục tiêu không.</li><li>Chức năng kỹ thuật có chính xác, ổn định không.</li><li>Có đạt hiệu quả học tập mong muốn không.</li></ol>
<p>Bốn điều này cũng chính là lý do phải đánh giá. Mỗi lý do gắn với một rủi ro: video ghi sai công thức thì cả lớp học sai; slide đẹp nhưng quá khó với lớp 6; phần mềm treo giữa giờ thì vỡ kế hoạch; xem rất vui mà cuối giờ không nhớ gì.</p>
<p>Còn một lý do nữa: phương tiện chỉ là một phần của quá trình dạy học, tác dụng khác nhau ở tình huống và người học khác nhau, nên không thể suy đoán mà phải thử.</p>
<h3>Hai thời điểm đánh giá</h3>
<ul><li>Theo giai đoạn, ngay trong lúc thiết kế: để sửa kịp thời, ít tốn kém.</li><li>Khi đã hoàn thiện: để kết luận có dùng hay không.</li></ul>
<h3>Hai nhóm phương pháp và một cách trung gian</h3>
<div class="scroll"><table><thead><tr><th></th><th>Theo hình thức</th><th>Theo thực nghiệm</th><th>Gần thực nghiệm</th></tr></thead><tbody>
<tr><td>Xem xét gì</td><td>Nội dung, sư phạm, kỹ thuật</td><td>Hiệu quả học tập</td><td>Hiệu quả học tập</td></tr>
<tr><td>Cách làm</td><td>Bộ tiêu chí, chạy thử, lấy ý kiến nhận xét</td><td>So sánh hai nhóm: có và không dùng phương tiện</td><td>Dựa vào kinh nghiệm giảng dạy của giáo viên</td></tr>
<tr><td>Ưu điểm</td><td>Đơn giản, rẻ, không cần giờ dạy thật</td><td>Đo được hiệu quả qua chính người học</td><td>Biết hiệu quả mà không cần thống kê</td></tr>
<tr><td>Nhược điểm</td><td>Không kết luận được hiệu quả học tập, mang tính chủ quan</td><td>Tốn kém; phải xây hai tiến trình dạy; mục tiêu phải đo được</td><td>Phụ thuộc vào người đánh giá, chỉ dùng trong điều kiện cụ thể</td></tr></tbody></table></div>
<p>Tên gọi theo slide của thầy là “theo thực nghiệm” và “gần thực nghiệm”. Trong bài giảng in, hai cách này ghi là “theo kinh nghiệm” và “giả kinh nghiệm”. Gặp tên nào trong đề cũng là một thứ.</p>
<p>Cách làm thực nghiệm trên slide: kiểm tra trình độ ban đầu của tất cả, chia nhóm thử nghiệm và nhóm kiểm tra, kiểm tra tiếp theo, rồi kiểm tra lại sau một thời gian. Sự khác biệt giữa hai nhóm chính là hiệu quả. Cách gần thực nghiệm cần điều kiện: giáo viên có khả năng tự điều khiển, tự nhận xét.</p>
<h3>Ví dụ dùng cho cả câu</h3>
<p>Bạn làm một video 5 phút về chu trình nước. Trong lúc dựng, nhờ một giáo viên Địa lý xem kịch bản và soát theo bảng tiêu chí: đó là đánh giá theo hình thức, theo giai đoạn. Khi xong, lớp 6A học có video, lớp 6B học bằng tranh, cùng mục tiêu và cùng bài kiểm tra: đó là đánh giá theo thực nghiệm. Nếu không đủ điều kiện, bạn dạy thử rồi tự so với các năm trước: đó là gần thực nghiệm.</p>`,
thi:'Đề 2021: lý do phải đánh giá, ví dụ, các nhóm phương pháp, ưu nhược điểm. Nêu hai nhóm chính trước, rồi thêm “gần thực nghiệm” như cách trung gian.',
tn:[['Nhược điểm lớn nhất của nhóm đánh giá theo hình thức?',['Không kết luận được hiệu quả học tập','Quá đắt','Cần hai lớp đối chứng','Phải dùng thống kê'],'Vì không ứng dụng trong tình huống dạy học thật.'],
['So sánh hai lớp, một lớp dùng và một lớp không dùng phương tiện là phương pháp nào?',['Theo thực nghiệm','Theo hình thức','Gần thực nghiệm','Theo giai đoạn'],'Sử dụng nhóm so sánh để đo hiệu quả học tập.'],
['Đánh giá ngay trong quá trình thiết kế nhằm mục đích gì?',['Sửa chữa kịp thời','Kết luận cuối cùng','Quảng bá','Xếp loại học sinh'],'Đánh giá khi hoàn thiện mới để kết luận.'],
['Phương pháp gần thực nghiệm dựa vào đâu?',['Kinh nghiệm và khả năng tự đánh giá của giáo viên','Nhóm đối chứng','Bảng tiêu chí của Bộ','Ý kiến phụ huynh'],'Nhược điểm vì thế là phụ thuộc vào con người.'],
['Trong đánh giá theo thực nghiệm, vì sao kiểm tra cả hai nhóm từ đầu?',['Để biết hai nhóm ngang nhau trước khi so sánh','Để loại học sinh yếu','Để tính học phí','Để chọn giáo viên'],'Có ngang nhau từ đầu thì khác biệt cuối cùng mới do phương tiện.']]},
{n:11,ten:'Kịch bản ứng dụng và Blended Learning',ng:'Bài giảng 3.4',cau:'c8',
y:'Phương tiện có thể tích hợp, bổ sung hoặc thay thế giờ giảng; dạy học kết hợp phối giáp mặt với trực tuyến để lấy ưu điểm của cả hai.',
than:`<h3>Kịch bản ứng dụng là gì</h3>
<p>Là bản mô tả đối tượng, mục tiêu, nội dung, phương pháp, tổ chức, hạ tầng cho việc dùng phương tiện, để đi từ trạng thái ban đầu tới trạng thái mong muốn. Kịch bản tốt có thể dùng lại cho tình huống tương tự.</p>
<h3>Nhìn từ việc ai điều khiển việc học</h3>
<p>Có sáu kịch bản: giáo viên điều khiển; chương trình điều khiển; tài liệu giảng dạy điều khiển; người học tự điều khiển; học theo nhóm; có người hướng dẫn (tutor) hỗ trợ.</p>
<h3>Nhìn từ cách tổ chức</h3>
<ul><li><b>Tích hợp:</b> dùng ở một vài thời điểm trong giờ giảng. Ví dụ clip mở bài để tạo động cơ.</li><li><b>Bổ sung:</b> dùng trước hoặc sau giờ giảng để chuẩn bị, củng cố, tự kiểm tra. Ví dụ làm thí nghiệm ảo trước khi vào phòng thí nghiệm thật đắt tiền.</li><li><b>Thay thế:</b> khóa học ảo thay giờ lên lớp, thường có tutor hỗ trợ.</li></ul>
<p>Tích hợp và bổ sung hay dùng ở đào tạo ban đầu. Thay thế hay dùng ở đào tạo tiếp tục, nâng cao.</p>
<p>Nhìn từ kinh tế đào tạo có hai kịch bản: hợp tác (các cơ sở cùng làm, cùng dùng) và môi giới (qua đơn vị trung gian quảng bá).</p>
<h3>Vì sao không thay thế hoàn toàn</h3>
<p>Học ảo thuần túy truyền được kiến thức nhưng thiếu tiếp xúc, giao tiếp xã hội, tương tác; khó hình thành tình cảm, khả năng tự quyết định, làm việc chung; năng lực sư phạm của thầy không thể hiện rõ. Học giáp mặt thuần túy lại bị bó vào giờ và chỗ, khó đáp ứng tốc độ riêng từng người. Từ hai thiếu sót đó sinh ra Blended Learning.</p>
<h3>Dạy học kết hợp</h3>
<blockquote>Blended Learning là mô hình kết hợp dạy học giáp mặt và dạy học ảo, nhằm phát huy ưu điểm của cả hai, dựa trên cơ sở lý luận dạy học.</blockquote>
<div data-fig="blended"></div>
<p>Giai đoạn giáp mặt giữ vai trò định hướng, dẫn dắt. Phần ảo càng nhiều thì vai trò này càng phải giữ vững.</p>
<h3>Hiệu quả</h3>
<p><b>Với người học:</b> chủ động thời gian, địa điểm; học theo tốc độ riêng, xem lại được; rèn tự học và kỹ năng số; giờ lên lớp dành cho thảo luận, thực hành; vẫn được gặp thầy, gặp bạn.</p>
<p><b>Với cơ sở đào tạo:</b> giảm áp lực phòng học, tăng quy mô; dùng lại học liệu; có dữ liệu theo dõi người học; đổi mới phương pháp; duy trì được việc dạy khi có gián đoạn như dịch bệnh.</p>
<p><b>Điều kiện:</b> hạ tầng mạng, LMS; học liệu tốt; giáo viên được tập huấn; người học có kỷ luật. Nêu được điều kiện và thách thức thì bài có chiều sâu hơn.</p>
<p class="bs">Phần hiệu quả và điều kiện ở trên được soạn thêm, vì bài giảng chủ yếu nói lý do và mô hình.</p>
<h3>Trước khi thiết kế: sáu câu hỏi trên slide</h3>
<p>Người học là ai? Muốn họ làm được gì? Bối cảnh có gì đặc biệt? Tổ chức đã sẵn sàng và ủng hộ chưa? Hạ tầng có rào cản gì? Nội dung nào hợp với cách truyền tải nào? Trả lời xong sáu câu mới chia phần giáp mặt và phần trực tuyến.</p>
<p>Một định nghĩa ngắn để trích (Harvey, 2004): B-learning là tiếp cận mềm dẻo, kết hợp dạy học giáp mặt với học tập từ xa, thường dựa trên Internet.</p>`,
thi:'Đề 2023 cho 4 điểm: lý do triển khai, hiệu quả cho người học và cho cơ sở đào tạo. Chia bài thành đúng ba phần đó.',
tn:[['Làm thí nghiệm ảo ở nhà trước khi vào phòng thí nghiệm là kịch bản nào?',['Bổ sung','Tích hợp','Thay thế','Môi giới'],'Nó chuẩn bị cho giờ học chứ không thay giờ học.'],
['Lý do cơ bản khiến học ảo thuần túy ít được ủng hộ?',['Thiếu giao tiếp xã hội và sự hình thành tình cảm, thái độ','Không có nội dung','Luôn đắt hơn','Không kiểm tra được'],'Bài giảng coi đây là lý do cơ bản nhất.'],
['Trong Blended Learning, giai đoạn giáp mặt giữ vai trò gì?',['Định hướng, dẫn dắt','Chỉ điểm danh','Không quan trọng','Chỉ để thi'],'Phần ảo càng nhiều, vai trò này càng phải giữ.'],
['Kịch bản thay thế thường dùng ở đâu?',['Đào tạo tiếp tục, nâng cao','Mẫu giáo','Đào tạo ban đầu','Chỉ trong phòng thí nghiệm'],'Tích hợp và bổ sung mới phổ biến ở đào tạo ban đầu.']]}
];
// Khung trả lời cho các dạng đề
const KHUNG={
pb:{ten:'Phân biệt, so sánh',nhan:'“phân biệt”, “so sánh”, “tại sao phải phân biệt”',buoc:['Định nghĩa ngắn từng khái niệm, mỗi cái một câu.','Nêu tiêu chí so sánh, trình bày theo từng tiêu chí hoặc kẻ bảng.','Hai ví dụ, chỉ rõ đâu là cái gì trong ví dụ đó.','Lý do hoặc ý nghĩa của việc phân biệt, gắn với việc giáo viên quyết định gì.','Câu kết: chúng khác nhau nhưng liên quan thế nào.'],mau:['n10','c4']},
pl:{ten:'Sắp xếp theo tiêu chí phân loại',nhan:'“hãy sắp xếp … dựa theo các tiêu chí phân loại”',buoc:['Mô tả lại tình huống trong một câu: ai dùng, dùng lúc nào, để làm gì.','Viết đủ năm tiêu chí. Mỗi tiêu chí: xếp loại, rồi “vì …”.','Nếu xếp được hai loại, nói rõ tình huống nào thì loại nào.','Chuyển sang chức năng: gọi tên, chỉ ra bộ phận thực hiện, tác dụng với người học.','Nêu nguyên tắc hoặc lý thuyết dạy học liên quan nếu đề hỏi.'],mau:['c2','n5']},
vt:{ten:'Phân tích vai trò, chức năng',nhan:'“phân tích vai trò”, “thể hiện chức năng gì”',buoc:['Khái niệm của đối tượng được hỏi.','Mỗi vai trò một đoạn: nêu ý, giải thích vì sao, ví dụ.','Một ví dụ lớn đi xuyên suốt sẽ dễ viết hơn nhiều ví dụ rời.','Vai trò của máy tính, ICT nếu đề có nhắc.','Hạn chế và cách khắc phục.'],mau:['c1','c9']},
ld:{ten:'Lý do, hiệu quả, ưu nhược điểm',nhan:'“những lý do”, “nêu ưu nhược điểm”, “hiệu quả”',buoc:['Khái niệm.','Lý do: chia theo nhóm (nội dung, sư phạm, kỹ thuật, hiệu quả) để không trùng ý.','Mỗi lý do kèm một rủi ro nếu không làm.','Ưu điểm đi cặp với nhược điểm, tốt nhất kẻ bảng.','Khi nào nên chọn cách nào.'],mau:['c6','c8']},
qt:{ten:'Căn cứ, quy trình, thiết kế',nhan:'“những căn cứ”, “trình bày các bước”, “hãy thiết kế”',buoc:['Nêu nguyên tắc chung: xuất phát từ mục tiêu dạy học.','Liệt kê đủ căn cứ hoặc bước theo thứ tự, mỗi mục một câu giải thích.','Áp dụng vào một bài học cụ thể: môn, lớp, mục tiêu, điều kiện.','Phần ICT làm thay đổi điều gì.','Kết: đánh giá, điều chỉnh sau khi dùng.'],mau:['c3','n27']},
yk:{ten:'Nêu ý kiến, bình luận',nhan:'“anh (chị) có đồng ý”, “hãy bình luận”',buoc:['Trả lời ngay: đồng ý, không, hay đồng ý một phần.','Căn cứ lý thuyết: định nghĩa hoặc mô hình trong bài giảng.','Hai lập luận, mỗi lập luận một ví dụ thật.','Mặt còn lại: khi nào ý kiến đó đúng.','Rút ra việc giáo viên nên làm.'],mau:['n4','n39']}
};
// Tập phân loại: giá trị theo thứ tự tiêu chí [ký hiệu, tạo dựng, tác động, lưu trữ, tư duy]; null = không hỏi. Mỗi mục kèm lý do.
const TC=[['Ký hiệu sử dụng',['Văn bản','Hình ảnh','Âm thanh','Văn bản và hình ảnh','Đa phương tiện']],['Tạo dựng và trình diễn',['Sơ cấp','Thứ cấp','Cao cấp']],['Phương thức tác động',['Độc lập','Tích hợp','Kết hợp']],['Cách lưu trữ',['Tương tự','Số']],['Trình độ tư duy',['Định hướng hành động','Hình tượng','Biểu tượng']]];
const PL=[
['Đoạn phim video giáo viên chiếu từ máy tính giữa giờ học','Đa phương tiện|có hình động, tiếng, có thể có chữ','Cao cấp|quay dựng cần máy quay và phần mềm, xem cần máy tính','Tích hợp|được đưa vào trong bài giảng của giáo viên','Số|là tệp lưu trên máy tính','Hình tượng|người học quan sát, không thao tác'],
['Khóa học trên LMS sinh viên tự học ở nhà, chủ yếu xem video và làm trắc nghiệm','Đa phương tiện|có video, tài liệu chữ, hình','Cao cấp|xây dựng và học đều cần máy tính, mạng','Độc lập|sinh viên tự học, không nằm trong giờ giảng; nếu học xen với lớp giáp mặt thì là kết hợp','Số|dữ liệu lưu trên máy chủ','Hình tượng|phần chính là xem; phần đọc tài liệu là biểu tượng, phần bài tập tương tác thiên về hành động'],
['Bộ slide PowerPoint chỉ có chữ và hình tĩnh, giáo viên dùng khi giảng','Văn bản và hình ảnh|không có âm thanh','Cao cấp|soạn bằng máy tính, chiếu bằng máy chiếu','Tích hợp|dùng trong bài giảng của giáo viên','Số|là tệp máy tính','Hình tượng|hình tĩnh là hình tượng; phần chữ, sơ đồ là biểu tượng, nên nói cả hai'],
['Sách giáo khoa in, học sinh tự đọc','Văn bản và hình ảnh|có chữ và tranh minh họa','Thứ cấp|in cần thiết bị, đọc thì không','Độc lập|đọc riêng được, đúng ví dụ của bài giảng','Tương tự|bản in trên giấy, không phải dữ liệu số','Biểu tượng|chủ yếu là chữ và công thức'],
['Thí nghiệm ảo lắp mạch điện, học sinh tự thao tác, đi kèm sách giáo khoa','Đa phương tiện|có hình động, chữ, số liệu, có thể có tiếng','Cao cấp|lập trình và chạy đều cần máy tính','Kết hợp|dùng cùng sách giáo khoa','Số|là phần mềm','Định hướng hành động|người học lắp, đo, thử nghiệm trên vật thay thế'],
['Tệp podcast bài giảng sinh viên nghe trên xe buýt','Âm thanh|chỉ có tiếng','Cao cấp|thu âm và phát đều cần thiết bị','Độc lập|nghe riêng, không cần phương tiện khác','Số|là tệp âm thanh số','Hình tượng|bài giảng xếp ghi nhớ bằng âm thanh vào hình tượng; nội dung lời nói thì mang tính biểu tượng'],
['Lời giảng và cử chỉ minh họa trực tiếp của giáo viên','Âm thanh|lời nói là chính, cử chỉ hỗ trợ','Sơ cấp|không cần thiết bị để tạo hay trình diễn',null,null,'Biểu tượng|lời nói là ngôn ngữ; cử chỉ minh họa thì là hình tượng'],
['Tranh quy trình rửa tay in khổ lớn, treo và giảng trên lớp','Văn bản và hình ảnh|hình vẽ kèm chú thích','Thứ cấp|in cần thiết bị, xem thì không','Tích hợp|giáo viên dùng trong bài giảng','Tương tự|bản in vật lý','Hình tượng|tranh tĩnh để quan sát'],
['Trò chơi Kahoot giáo viên tổ chức cuối giờ để củng cố','Đa phương tiện|chữ, hình, nhạc, màu','Cao cấp|soạn và chơi đều cần thiết bị','Tích hợp|là một hoạt động trong giờ dạy','Số|lưu trên máy chủ','Định hướng hành động|người học tham gia trò chơi, trả lời, cạnh tranh'],
['Băng cassette luyện nghe đi kèm giáo trình tiếng Anh cũ','Âm thanh|chỉ có tiếng','Cao cấp|thu và phát đều cần thiết bị','Kết hợp|dùng cùng giáo trình','Tương tự|ghi trên băng từ','Hình tượng|cảm nhận bằng âm thanh; phần ngôn ngữ mang tính biểu tượng'],
['Cabin mô phỏng lái ô tô ở trung tâm dạy lái, dùng trước khi ra xe thật','Đa phương tiện|hình, tiếng, chỉ dẫn chữ','Cao cấp|chế tạo và vận hành đều cần thiết bị','Kết hợp|dùng cùng bài lý thuyết và xe thật; tập riêng một mình thì là độc lập','Số|hình ảnh do máy tính tạo','Định hướng hành động|người học thao tác vô lăng, phanh, ga'],
['Ứng dụng Duolingo sinh viên tự học ngoại ngữ','Đa phương tiện|chữ, hình, tiếng','Cao cấp|lập trình và sử dụng đều cần thiết bị','Độc lập|tự học riêng; dùng kèm bài trên lớp thì là kết hợp','Số|dữ liệu trên máy chủ','Định hướng hành động|nghe, viết, ghép từ; có thêm yếu tố hình tượng và biểu tượng'],
['Tranh in “Lực nâng cánh máy bay” có hình, chữ và công thức, thầy treo khi giảng (bài mẫu của thầy)','Văn bản và hình ảnh|có hình vẽ, chữ và công thức, không có tiếng','Thứ cấp|in cần thiết bị, xem thì không','Tích hợp|được đưa vào trong bài giảng','Tương tự|in trên giấy','Biểu tượng|sơ đồ, mũi tên, công thức; slide của thầy nối thêm sang hình tượng vì có hình vẽ'],
['Mô phỏng máy tính về mạch điện xoay chiều, giáo viên dùng trong giờ học và cho học sinh thao tác (bài tập của thầy)','Đa phương tiện|hình động, chữ, đồ thị, có thể có tiếng','Cao cấp|tạo và chạy đều cần máy tính','Tích hợp|giáo viên dùng trong giờ học','Số|chương trình lưu trên máy tính','Định hướng hành động|học sinh lắp mạch, đổi thông số; nếu chỉ xem thầy làm thì là hình tượng']
];
