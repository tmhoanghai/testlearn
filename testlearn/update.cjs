const fs = require('fs');

const content = fs.readFileSync('src/data/lessons.ts', 'utf-8');

const newQuizzes = {
  "l3": [
    { id: "l3_q1", question: "Đệ quy trong lập trình là gì?", options: ["Một vòng lặp vô hạn", "Một hàm tự gọi lại chính nó", "Một kiểu dữ liệu mới", "Một lỗi cú pháp"], answerIndex: 1, difficulty: "Easy" },
    { id: "l3_q2", question: "Hai thành phần sống còn của một hàm đệ quy là gì?", options: ["Biến cục bộ và biến toàn cục", "Vòng lặp For và While", "Trường hợp cơ sở và Bước đệ quy", "Đầu vào và đầu ra"], answerIndex: 2, difficulty: "Easy" },
    { id: "l3_q3", question: "Trường hợp cơ sở (Base Case) có vai trò gì trong hàm đệ quy?", options: ["Làm cho hàm chạy nhanh hơn", "Là điểm dừng của đệ quy", "Khởi tạo biến", "In kết quả ra màn hình"], answerIndex: 1, difficulty: "Easy" },
    { id: "l3_q4", question: "Nếu hàm đệ quy không có điểm dừng, điều gì sẽ xảy ra?", options: ["Chương trình chạy bình thường", "Hàm trả về 0", "Lỗi Stack Overflow do cạn kiệt bộ nhớ", "Máy tính tự khởi động lại"], answerIndex: 2, difficulty: "Medium" },
    { id: "l3_q5", question: "Bước đệ quy (Recursive Step) thực hiện công việc gì?", options: ["Dừng chương trình", "Tự gọi lại chính mình với dữ liệu đầu vào nhỏ hơn", "Xóa dữ liệu", "Khai báo biến mới"], answerIndex: 1, difficulty: "Medium" },
    { id: "l3_q6", question: "Ý tưởng cốt lõi của đệ quy được ví như chiến thuật nào?", options: ["Đánh nhanh thắng nhanh", "Chia để trị", "Phòng ngự phản công", "Lấy thịt đè người"], answerIndex: 1, difficulty: "Easy" },
    { id: "l3_q7", question: "Đệ quy thường được sử dụng hiệu quả trong các trường hợp nào?", options: ["Tính tổng 2 số", "In ra chữ Hello", "Duyệt cây, đồ thị, thuật toán sắp xếp nâng cao", "Khai báo mảng"], answerIndex: 2, difficulty: "Medium" },
    { id: "l3_q8", question: "Một trong những lỗi phổ biến nhất khi mới học đệ quy là gì?", options: ["Quên viết điều kiện dừng", "Dùng sai tên hàm", "Thiếu dấu chấm phẩy", "Khai báo sai kiểu dữ liệu"], answerIndex: 0, difficulty: "Easy" },
    { id: "l3_q9", question: "So với vòng lặp thông thường, đệ quy thường có ưu điểm gì về mặt mã nguồn?", options: ["Chạy nhanh hơn rất nhiều", "Tốn ít bộ nhớ hơn", "Ngắn gọn, thanh lịch và dễ đọc hơn", "Không bao giờ bị lỗi"], answerIndex: 2, difficulty: "Medium" },
    { id: "l3_q10", question: "Tại sao cần tối ưu hóa đệ quy (ví dụ: dùng Memoization) trong một số bài toán như Fibonacci?", options: ["Để code ngắn hơn", "Để tránh tính toán trùng lặp khiến thời gian chạy tăng theo cấp số mũ", "Để đổi tên biến", "Để dùng được vòng lặp"], answerIndex: 1, difficulty: "Hard" }
  ],
  "l4": [
    { id: "l4_q1", question: "Ngăn xếp (Stack) hoạt động theo nguyên tắc nào?", options: ["FIFO (First In, First Out)", "LIFO (Last In, First Out)", "Ngẫu nhiên", "Ưu tiên giá trị lớn nhất"], answerIndex: 1, difficulty: "Easy" },
    { id: "l4_q2", question: "Nguyên tắc LIFO có nghĩa là gì?", options: ["Vào trước, ra trước", "Vào sau, ra trước", "Vào cùng lúc, ra cùng lúc", "Không có thứ tự"], answerIndex: 1, difficulty: "Easy" },
    { id: "l4_q3", question: "Trong thư viện <stack> của C++, hàm nào dùng để thêm một phần tử vào đỉnh ngăn xếp?", options: ["add()", "insert()", "push()", "append()"], answerIndex: 2, difficulty: "Easy" },
    { id: "l4_q4", question: "Hàm nào dùng để loại bỏ phần tử ở đỉnh ngăn xếp?", options: ["delete()", "remove()", "pop()", "clear()"], answerIndex: 2, difficulty: "Easy" },
    { id: "l4_q5", question: "Để xem giá trị của phần tử ở đỉnh ngăn xếp mà KHÔNG loại bỏ nó, ta dùng hàm nào?", options: ["peek()", "top()", "front()", "get()"], answerIndex: 1, difficulty: "Medium" },
    { id: "l4_q6", question: "Ngăn xếp thường được ứng dụng trong tính năng nào của các phần mềm soạn thảo?", options: ["Lưu file (Save)", "In ấn (Print)", "Hoàn tác (Undo)", "Tìm kiếm (Search)"], answerIndex: 2, difficulty: "Easy" },
    { id: "l4_q7", question: "Hàm empty() trong thư viện <stack> có tác dụng gì?", options: ["Làm rỗng ngăn xếp", "Kiểm tra xem ngăn xếp có đang trống hay không", "Xóa phần tử cuối cùng", "Tạo ngăn xếp mới"], answerIndex: 1, difficulty: "Medium" },
    { id: "l4_q8", question: "Khi lấy một phần tử ra khỏi ngăn xếp bằng pop(), phần tử đó nằm ở vị trí nào?", options: ["Ở đáy ngăn xếp", "Ở giữa ngăn xếp", "Ở đỉnh ngăn xếp", "Vị trí ngẫu nhiên"], answerIndex: 2, difficulty: "Easy" },
    { id: "l4_q9", question: "Cấu trúc dữ liệu Stack giống với ví dụ thực tế nào nhất trong bài học?", options: ["Hàng người chờ mua vé", "Một chồng đĩa trong quán ăn", "Danh bạ điện thoại", "Bản đồ thành phố"], answerIndex: 1, difficulty: "Easy" },
    { id: "l4_q10", question: "Tại sao Stack lại cực kỳ hữu ích trong việc quản lý lịch sử hành động?", options: ["Vì nó lưu trữ dữ liệu vĩnh viễn", "Vì nó tự động nén dữ liệu", "Vì nó cho phép quay ngược thời gian theo đúng trình tự ngược lại", "Vì nó chạy rất nhanh"], answerIndex: 2, difficulty: "Medium" }
  ],
  "l7": [
    { id: "l7_q1", question: "Ý tưởng chính của thuật toán Sắp xếp nổi bọt (Bubble Sort) là gì?", options: ["Chia mảng làm hai nửa", "Tìm phần tử nhỏ nhất và đưa lên đầu", "Lặp đi lặp lại việc đổi chỗ các phần tử kề nhau nếu chúng đứng sai thứ tự", "Chèn phần tử vào vị trí thích hợp"], answerIndex: 2, difficulty: "Easy" },
    { id: "l7_q2", question: "Sau mỗi vòng lặp (lượt duyệt) của Bubble Sort, phần tử lớn nhất sẽ nằm ở đâu?", options: ["Ở đầu mảng", "Ở giữa mảng", "Được đưa về đúng vị trí cuối cùng của nó", "Bị xóa khỏi mảng"], answerIndex: 2, difficulty: "Easy" },
    { id: "l7_q3", question: "Thuật toán Bubble Sort tối ưu sẽ dừng lại sớm khi nào?", options: ["Khi đã duyệt được một nửa mảng", "Khi không còn phép hoán đổi nào cần thực hiện trong một lượt duyệt", "Khi tìm thấy số 0", "Khi mảng có quá nhiều phần tử"], answerIndex: 1, difficulty: "Medium" },
    { id: "l7_q4", question: "Trong Bubble Sort, ta thực hiện so sánh các phần tử như thế nào?", options: ["So sánh phần tử đầu và phần tử cuối", "So sánh từng cặp phần tử kề nhau", "So sánh tất cả với phần tử đầu tiên", "So sánh ngẫu nhiên"], answerIndex: 1, difficulty: "Easy" },
    { id: "l7_q5", question: "Biến 'swapped' (kiểu bool) thường được dùng trong code Bubble Sort để làm gì?", options: ["Đếm số lần hoán đổi", "Lưu giá trị phần tử lớn nhất", "Tối ưu hóa: dừng thuật toán sớm nếu mảng đã được sắp xếp", "Đảo ngược mảng"], answerIndex: 2, difficulty: "Medium" },
    { id: "l7_q6", question: "Nếu trong một lượt duyệt từ đầu đến cuối mảng mà KHÔNG có bất kỳ sự hoán đổi nào xảy ra, điều đó có ý nghĩa gì?", options: ["Thuật toán bị lỗi", "Mảng đã được sắp xếp hoàn toàn", "Cần duyệt thêm một lần nữa", "Mảng bị rỗng"], answerIndex: 1, difficulty: "Medium" },
    { id: "l7_q7", question: "Bubble Sort giống với ví dụ thực tế nào trong bài học?", options: ["Xếp bài tú lơ khơ", "Một hàng binh lính đổi chỗ cho nhau để người cao nhất đứng cuối hàng", "Tìm sách trong thư viện", "Chia kẹo cho trẻ em"], answerIndex: 1, difficulty: "Easy" },
    { id: "l7_q8", question: "Thuật toán Bubble Sort sử dụng cấu trúc điều khiển nào chủ yếu?", options: ["If-Else lồng nhau", "Switch-Case", "Hai vòng lặp lồng nhau", "Đệ quy"], answerIndex: 2, difficulty: "Easy" },
    { id: "l7_q9", question: "Vòng lặp ngoài trong thuật toán Bubble Sort có vai trò gì?", options: ["Thực hiện hoán đổi", "Đảm bảo thực hiện đủ số lượt duyệt cần thiết", "In mảng ra màn hình", "Nhập dữ liệu"], answerIndex: 1, difficulty: "Medium" },
    { id: "l7_q10", question: "Tại sao thuật toán này lại có tên là 'nổi bọt' (Bubble)?", options: ["Vì code của nó có hình bong bóng", "Vì nó chạy rất nhẹ nhàng", "Vì phần tử lớn nhất sẽ 'nổi' dần lên cuối mảng sau mỗi lượt duyệt", "Vì nó dễ bay hơi khỏi bộ nhớ"], answerIndex: 2, difficulty: "Easy" }
  ],
  "l17": [
    { id: "l17_q1", question: "Tìm kiếm nhị phân (Binary Search) hoạt động dựa trên nguyên lý nào?", options: ["Vết dầu loang", "Chia để trị", "Thử và sai", "Quay lui"], answerIndex: 1, difficulty: "Easy" },
    { id: "l17_q2", question: "Điều kiện BẮT BUỘC đối với danh sách dữ liệu trước khi áp dụng Tìm kiếm nhị phân là gì?", options: ["Danh sách phải chứa số chẵn", "Danh sách phải có độ dài là lũy thừa của 2", "Danh sách phải được sắp xếp theo thứ tự", "Danh sách không được có số âm"], answerIndex: 2, difficulty: "Easy" },
    { id: "l17_q3", question: "Tại mỗi bước, Tìm kiếm nhị phân so sánh giá trị cần tìm với phần tử ở vị trí nào?", options: ["Phần tử đầu tiên", "Phần tử cuối cùng", "Phần tử nằm ở chính giữa phạm vi tìm kiếm", "Phần tử ngẫu nhiên"], answerIndex: 2, difficulty: "Easy" },
    { id: "l17_q4", question: "Nhờ việc chia đôi liên tục, tốc độ tìm kiếm của Binary Search tăng lên theo hàm gì?", options: ["Hàm tuyến tính (O(N))", "Hàm bậc hai (O(N^2))", "Hàm logarit (O(log N))", "Hàm mũ (O(2^N))"], answerIndex: 2, difficulty: "Medium" },
    { id: "l17_q5", question: "Nếu giá trị tại vị trí 'mid' NHỎ HƠN mục tiêu cần tìm (trong mảng tăng dần), ta sẽ làm gì tiếp theo?", options: ["Dời giới hạn 'left' đến vị trí 'mid + 1'", "Dời giới hạn 'right' đến vị trí 'mid - 1'", "Dừng thuật toán", "Tìm lại từ đầu"], answerIndex: 0, difficulty: "Medium" },
    { id: "l17_q6", question: "Nếu giá trị tại vị trí 'mid' LỚN HƠN mục tiêu cần tìm (trong mảng tăng dần), ta sẽ làm gì tiếp theo?", options: ["Dời giới hạn 'left' đến vị trí 'mid + 1'", "Dời giới hạn 'right' đến vị trí 'mid - 1'", "Tăng 'mid' lên 1", "Giảm 'mid' đi 1"], answerIndex: 1, difficulty: "Medium" },
    { id: "l17_q7", question: "Quá trình tìm kiếm nhị phân kết thúc THẤT BẠI (không tìm thấy) khi nào?", options: ["Khi 'left' bằng 'right'", "Khi 'left' vượt qua 'right' (left > right)", "Khi 'mid' bằng 0", "Khi duyệt hết mảng"], answerIndex: 1, difficulty: "Medium" },
    { id: "l17_q8", question: "Tìm kiếm nhị phân giống với ví dụ thực tế nào trong bài học?", options: ["Tìm một từ trong từ điển bằng cách lật từng trang", "Tìm một từ trong từ điển bằng cách mở ra giữa cuốn sách và thu hẹp phạm vi", "Tìm đồ thất lạc trong phòng", "Đếm số lượng học sinh trong lớp"], answerIndex: 1, difficulty: "Easy" },
    { id: "l17_q9", question: "Ưu điểm lớn nhất của Tìm kiếm nhị phân so với tìm kiếm tuần tự (Linear Search) là gì?", options: ["Code ngắn hơn", "Không cần mảng phải sắp xếp", "Loại bỏ ngay lập tức một nửa số lượng phần tử không phù hợp sau mỗi bước", "Dễ hiểu hơn"], answerIndex: 2, difficulty: "Easy" },
    { id: "l17_q10", question: "Trong code C++, công thức tính vị trí 'mid' an toàn để tránh lỗi tràn số (Overflow) khi mảng rất lớn là gì?", options: ["mid = (left + right) / 2", "mid = left + right / 2", "mid = left + (right - left) / 2", "mid = right - left / 2"], answerIndex: 2, difficulty: "Hard" }
  ],
  "l8": [
    { id: "l8_q1", question: "Ý tưởng cốt lõi của Sắp xếp chọn (Selection Sort) là gì?", options: ["Đổi chỗ liên tục các phần tử kề nhau", "Chia mảng làm hai nửa và gọi đệ quy", "Tìm phần tử nhỏ nhất/lớn nhất trong phần chưa sắp xếp và đưa về đầu phần đó", "Chèn phần tử vào mảng đã sắp xếp"], answerIndex: 2, difficulty: "Easy" },
    { id: "l8_q2", question: "Về mặt logic, Selection Sort chia mảng thành mấy phần trong quá trình hoạt động?", options: ["Không chia phần nào", "Hai phần: đã sắp xếp (bên trái) và chưa sắp xếp (bên phải)", "Ba phần", "Nhiều phần nhỏ bằng nhau"], answerIndex: 1, difficulty: "Medium" },
    { id: "l8_q3", question: "Ở mỗi bước (mỗi vòng lặp ngoài), Selection Sort thực hiện tối đa bao nhiêu phép hoán đổi (swap)?", options: ["Rất nhiều phép hoán đổi", "Không có phép hoán đổi nào", "Một phép hoán đổi duy nhất", "Tùy thuộc vào dữ liệu"], answerIndex: 2, difficulty: "Medium" },
    { id: "l8_q4", question: "So với Bubble Sort, Selection Sort có ưu điểm gì nổi bật?", options: ["Chạy nhanh hơn gấp 10 lần", "Giảm thiểu tối đa số lượng phép hoán đổi, giúp tiết kiệm chi phí ghi dữ liệu", "Code ngắn hơn", "Không cần dùng vòng lặp"], answerIndex: 1, difficulty: "Medium" },
    { id: "l8_q5", question: "Trong code Selection Sort, biến 'min_idx' thường được dùng để làm gì?", options: ["Lưu giá trị nhỏ nhất", "Lưu lại CHỈ SỐ (vị trí) của phần tử nhỏ nhất tìm được trong đoạn chưa sắp xếp", "Đếm số lần lặp", "Lưu kích thước mảng"], answerIndex: 1, difficulty: "Medium" },
    { id: "l8_q6", question: "Vòng lặp ngoài (biến i) trong Selection Sort có vai trò gì?", options: ["Tìm phần tử nhỏ nhất", "Xác định vị trí hiện tại cần đặt phần tử nhỏ nhất vào", "In mảng", "Hoán đổi phần tử"], answerIndex: 1, difficulty: "Medium" },
    { id: "l8_q7", question: "Vòng lặp trong (biến j) trong Selection Sort bắt đầu duyệt từ vị trí nào?", options: ["Từ đầu mảng (0)", "Từ cuối mảng", "Từ vị trí ngay sau vị trí hiện tại của vòng lặp ngoài (i + 1)", "Từ vị trí i"], answerIndex: 2, difficulty: "Hard" },
    { id: "l8_q8", question: "Thuật toán Selection Sort giống với ví dụ thực tế nào trong bài học?", options: ["Xếp hàng theo chiều cao", "Tìm lá bài nhỏ nhất trong bộ bài lộn xộn và xếp lên đầu", "Chia bài cho người chơi", "Trộn bài"], answerIndex: 1, difficulty: "Easy" },
    { id: "l8_q9", question: "Sau mỗi vòng lặp ngoài của Selection Sort, điều gì chắc chắn được đảm bảo?", options: ["Toàn bộ mảng đã được sắp xếp", "Một vị trí chính xác tuyệt đối được chốt ở đầu mảng (phần đã sắp xếp dài thêm 1)", "Mảng bị đảo ngược", "Không có gì thay đổi"], answerIndex: 1, difficulty: "Medium" },
    { id: "l8_q10", question: "Tại sao Selection Sort được coi là thuật toán 'điềm tĩnh' hơn Bubble Sort?", options: ["Vì nó chạy chậm hơn", "Vì nó không dùng vòng lặp", "Vì nó chỉ ghi nhớ vị trí tốt nhất và hoán đổi một lần duy nhất ở cuối mỗi lượt", "Vì nó tốn ít bộ nhớ hơn"], answerIndex: 2, difficulty: "Medium" }
  ],
  "l10": [
    { id: "l10_q1", question: "Mảng cộng dồn (Prefix Sum) là kỹ thuật chủ yếu dùng để làm gì?", options: ["Sắp xếp mảng", "Tìm phần tử lớn nhất", "Tính tổng của bất kỳ đoạn con [L, R] nào trong thời gian O(1)", "Đảo ngược mảng"], answerIndex: 2, difficulty: "Easy" },
    { id: "l10_q2", question: "Mảng P trong kỹ thuật Prefix Sum lưu trữ giá trị gì tại vị trí P[i]?", options: ["Giá trị của phần tử thứ i", "Tổng của tất cả các phần tử từ đầu mảng đến vị trí i", "Số lượng phần tử chẵn", "Tích của các phần tử"], answerIndex: 1, difficulty: "Easy" },
    { id: "l10_q3", question: "Công thức chuẩn để tính tổng các phần tử từ chỉ số L đến R sử dụng mảng Prefix Sum P là gì?", options: ["P[R] + P[L]", "P[R] - P[L]", "P[R] - P[L-1]", "P[R] / P[L]"], answerIndex: 2, difficulty: "Medium" },
    { id: "l10_q4", question: "Để xây dựng xong mảng Prefix Sum, ta cần duyệt qua mảng gốc bao nhiêu lần?", options: ["Một lần duy nhất", "Hai lần", "N lần", "Không cần duyệt"], answerIndex: 0, difficulty: "Easy" },
    { id: "l10_q5", question: "Thời gian (Độ phức tạp) để xây dựng mảng Prefix Sum ban đầu là bao nhiêu?", options: ["O(1)", "O(log N)", "O(N)", "O(N^2)"], answerIndex: 2, difficulty: "Medium" },
    { id: "l10_q6", question: "Thời gian để thực hiện MỖI truy vấn tính tổng đoạn [L, R] sau khi ĐÃ CÓ mảng Prefix Sum là bao nhiêu?", options: ["O(1) - Hằng số", "O(log N)", "O(N)", "O(N^2)"], answerIndex: 0, difficulty: "Medium" },
    { id: "l10_q7", question: "Tại sao trong thực hành, người ta thường sử dụng mảng Prefix Sum có kích thước N+1 (1-based index) và P[0] = 0?", options: ["Để tốn thêm bộ nhớ", "Để công thức P[R] - P[L-1] hoạt động trơn tru, không bị lỗi khi L=1", "Để mảng đẹp hơn", "Để dễ in ra màn hình"], answerIndex: 1, difficulty: "Hard" },
    { id: "l10_q8", question: "Kỹ thuật Prefix Sum là một ví dụ điển hình của sự đánh đổi (trade-off) nào trong lập trình?", options: ["Đánh đổi thời gian lấy bộ nhớ", "Đánh đổi bộ nhớ (tạo thêm mảng P) để lấy tốc độ xử lý thời gian (truy vấn O(1))", "Đánh đổi code ngắn lấy code dài", "Đánh đổi độ chính xác lấy tốc độ"], answerIndex: 1, difficulty: "Medium" },
    { id: "l10_q9", question: "Prefix Sum giống với ví dụ thực tế nào trong bài học?", options: ["Đếm số sách trong thư viện", "Tính sẵn tổng số lương thực thu được từ ngày 1 đến từng ngày để trả lời nhà vua nhanh chóng", "Xếp hàng mua vé", "Tìm đường đi ngắn nhất"], answerIndex: 1, difficulty: "Easy" },
    { id: "l10_q10", question: "Nếu mảng gốc A = [1, 2, 3], mảng Prefix Sum P (1-based, P[0]=0) sẽ có các giá trị nào?", options: ["P = [1, 2, 3]", "P = [0, 1, 2, 3]", "P = [0, 1, 3, 6]", "P = [1, 3, 6]"], answerIndex: 2, difficulty: "Hard" }
  ],
  "l11": [
    { id: "l11_q1", question: "Kỹ thuật Đếm tần suất (Frequency Counting) sử dụng công cụ gì làm nòng cốt?", options: ["Vòng lặp While", "Một mảng phụ (mảng đếm/mảng đánh dấu)", "Hàm đệ quy", "Cấu trúc Switch-Case"], answerIndex: 1, difficulty: "Easy" },
    { id: "l11_q2", question: "Mục đích chính của mảng đếm trong kỹ thuật này là gì?", options: ["Lưu trữ các giá trị của mảng gốc", "Lưu trữ SỐ LẦN XUẤT HIỆN của các giá trị trong mảng gốc", "Sắp xếp mảng gốc", "Xóa các phần tử trùng lặp"], answerIndex: 1, difficulty: "Easy" },
    { id: "l11_q3", question: "Ý tưởng then chốt (cốt lõi) của kỹ thuật đếm tần suất là gì?", options: ["Dùng vòng lặp lồng nhau để đếm", "Sử dụng chính GIÁ TRỊ của phần tử trong mảng gốc làm CHỈ SỐ (index) cho mảng đếm", "Sắp xếp mảng trước khi đếm", "Chia mảng làm nhiều phần nhỏ"], answerIndex: 1, difficulty: "Medium" },
    { id: "l11_q4", question: "Kỹ thuật đếm tần suất giúp giảm thời gian đếm toàn bộ mảng từ O(N^2) xuống còn bao nhiêu?", options: ["O(log N)", "O(N) - Chỉ cần một lượt duyệt duy nhất", "O(1)", "O(N log N)"], answerIndex: 1, difficulty: "Medium" },
    { id: "l11_q5", question: "Lệnh `count[x]++` trong vòng lặp có ý nghĩa gì?", options: ["Tăng giá trị của x lên 1", "Đi đến 'ngăn kéo' số x và cộng thêm 1 vào số lần xuất hiện ở đó", "Tăng kích thước mảng count", "Chuyển sang phần tử tiếp theo"], answerIndex: 1, difficulty: "Medium" },
    { id: "l11_q6", question: "Kỹ thuật đếm tần suất giống với ví dụ thực tế nào trong bài học?", options: ["Xếp hàng mua vé", "Bỏ phiếu bầu cử lớp trưởng vào các hòm phiếu mang tên từng người", "Tìm sách trong thư viện", "Tính tổng tiền đi chợ"], answerIndex: 1, difficulty: "Easy" },
    { id: "l11_q7", question: "Điều kiện lý tưởng nhất để áp dụng mảng đếm (dùng mảng tĩnh) là gì?", options: ["Các giá trị là số thực", "Các giá trị là chuỗi dài", "Các giá trị là số nguyên không âm và nằm trong một phạm vi nhỏ (ví dụ 0 đến 10^6)", "Các giá trị là số âm rất lớn"], answerIndex: 2, difficulty: "Medium" },
    { id: "l11_q8", question: "Lỗi sai cực kỳ nghiêm trọng nào có thể xảy ra nếu mảng đếm có kích thước nhỏ hơn giá trị lớn nhất trong mảng gốc?", options: ["Chương trình chạy chậm", "Lỗi truy cập bộ nhớ (Out of bounds)", "Kết quả đếm bị âm", "Không có lỗi gì"], answerIndex: 1, difficulty: "Medium" },
    { id: "l11_q9", question: "Tại sao BẮT BUỘC phải khởi tạo mảng đếm bằng 0 ban đầu (ví dụ: `int count[100] = {0};`)?", options: ["Để tiết kiệm bộ nhớ", "Để tránh các giá trị rác trong bộ nhớ làm sai lệch kết quả đếm", "Để code đẹp hơn", "C++ bắt buộc như vậy"], answerIndex: 1, difficulty: "Easy" },
    { id: "l11_q10", question: "Nếu các giá trị trong mảng gốc quá lớn (ví dụ 10^9) hoặc là số âm, ta nên dùng cấu trúc dữ liệu nào thay cho mảng tĩnh để đếm tần suất?", options: ["std::vector", "std::stack", "std::map hoặc std::unordered_map", "std::queue"], answerIndex: 2, difficulty: "Hard" }
  ]
};

let newContent = content;

// Replace each genericQuizzes array
for (const [key, quizzes] of Object.entries(newQuizzes)) {
  const startIdx = newContent.indexOf(`"${key}": [`);
  if (startIdx !== -1) {
    // Find the matching closing bracket
    let endIdx = -1;
    let bracketCount = 0;
    for (let i = startIdx + `"${key}": [`.length - 1; i < newContent.length; i++) {
      if (newContent[i] === '[') bracketCount++;
      if (newContent[i] === ']') {
        bracketCount--;
        if (bracketCount === 0) {
          endIdx = i;
          break;
        }
      }
    }
    
    if (endIdx !== -1) {
      const formattedQuizzes = JSON.stringify(quizzes, null, 2)
        .replace(/\n/g, '\n      ')
        .replace(/^\[/, '[\n')
        .replace(/\]$/, '    ]');
      
      newContent = newContent.substring(0, startIdx) + `"${key}": ` + formattedQuizzes + newContent.substring(endIdx + 1);
    }
  } else {
    // Append to the end of genericQuizzes
    const endOfGenericQuizzes = newContent.indexOf('  };', newContent.indexOf('const genericQuizzes: Record<string, Quiz[]> = {'));
    if (endOfGenericQuizzes !== -1) {
      const formattedQuizzes = JSON.stringify(quizzes, null, 2)
        .replace(/\n/g, '\n    ')
        .replace(/^\[/, '[\n')
        .replace(/\]$/, '  ]');
      
      // Find the last bracket before endOfGenericQuizzes
      const insertIdx = newContent.lastIndexOf(']', endOfGenericQuizzes) + 1;
      
      newContent = newContent.substring(0, insertIdx) + `,\n    "${key}": ` + formattedQuizzes + newContent.substring(insertIdx);
    } else {
      console.log(`Could not find end of genericQuizzes for key ${key}`);
    }
  }
}

fs.writeFileSync('src/data/lessons.ts', newContent);
console.log('Updated quizzes for l3, l4, l7, l17, l8, l10, l11');
