const fs = require('fs');

const newPerks = [
  { id: 'p1', name: 'Học Giả Thông Thái', description: '+50% EXP khi làm đúng Quiz', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p2', name: 'Bàn Tay Vàng', description: '+50% EXP khi hoàn thành Practice', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p3', name: 'Kẻ Săn Tiền Thưởng', description: '+2 EXP bonus mỗi bài học', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p4', name: 'Lá Chắn Kiên Cường', description: '+5 EXP ngay cả khi trả lời sai Quiz', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p5', name: 'Thần Đồng Combo', description: 'Tăng 20% EXP khi đạt Combo > 2', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p6', name: 'Người Mở Đường', description: '+10 EXP khi hoàn thành toàn bộ bài học', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p7', name: 'May Mắn Bất Ngờ', description: 'Có 10% cơ hội nhận thêm 5-15 EXP ngẫu nhiên', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p8', name: 'Thiên Tài Bẩm Sinh', description: 'Giảm 5% lượng EXP cần để lên cấp', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p9', name: 'Kẻ Hủy Diệt Boss', description: '+20 EXP khi đánh bại Boss', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p10', name: 'Tốc Độ Ánh Sáng', description: '+5 EXP khi hoàn thành bài học nhanh', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p11', name: 'Mắt Ưng', description: 'Giảm 1 phương án sai trong Quiz (20% cơ hội)', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p12', name: 'Kiên Trì', description: 'Không bị mất Streak nếu bỏ lỡ 1 ngày (Cooldown 7 ngày)', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p13', name: 'Nhà Sưu Tầm', description: '+2% cơ hội nhận Spin khi hoàn thành bài học', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p14', name: 'Hào Quang Rực Rỡ', description: '+50% EXP từ Daily Quests', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p15', name: 'Sức Mạnh Tình Bạn', description: 'Tăng 5% EXP cho mỗi Perk cùng loại trang bị', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p16', name: 'Tư Duy Nhanh', description: 'Giảm 10% thời gian chờ giữa các câu hỏi', rarity: 'Common', color: 'bg-gray-500' }, 
  { id: 'p17', name: 'Ghi Nhớ Siêu Tốc', description: 'Mở khóa gợi ý với 50% giá', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p18', name: 'Tập Trung Cao Độ', description: 'Tự động sửa 1 lỗi cú pháp nhỏ trong code mỗi bài', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p19', name: 'Bậc Thầy Thuật Toán', description: '+10% EXP khi giải bài tập Thuật Toán', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p20', name: 'Chiến Binh Bất Khuất', description: 'Hồi phục 1 mạng khi làm sai Quiz', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p21', name: 'Kẻ Trộm Thời Gian', description: 'Thêm 10 giây cho các bài tập tính giờ', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p22', name: 'Mọt Sách', description: '+1 EXP mỗi khi đọc xong lý thuyết', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p23', name: 'Bàn Phím Ma Thuật', description: 'Gõ code nhanh hơn 5% (Hiệu ứng hình ảnh)', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p24', name: 'Mắt Thần', description: 'Hiển thị độ khó ẩn của bài tập', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p25', name: 'Kẻ Săn Lỗi', description: '+5 EXP khi tìm ra lỗi trong code mẫu', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p26', name: 'Bậc Thầy Cấu Trúc', description: '+10% EXP khi giải bài tập Cấu Trúc Dữ Liệu', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p27', name: 'Tinh Thần Thép', description: 'Không bị trừ điểm khi làm sai bài tập Khó', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p28', name: 'Kẻ Đánh Cắp Trí Tuệ', description: 'Copy paste code không bị cảnh báo', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p29', name: 'Người Bảo Vệ', description: 'Bảo vệ Combo không bị đứt 1 lần mỗi ngày', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p30', name: 'Kẻ Lang Thang', description: '+2 EXP khi học bài cũ', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p31', name: 'Bậc Thầy Đồ Thị', description: '+15% EXP khi giải bài tập Đồ Thị', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p32', name: 'Kẻ Săn Rồng', description: '+30 EXP khi hoàn thành khóa học', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p33', name: 'Người Dẫn Đường', description: 'Mũi tên chỉ dẫn bài học tiếp theo sáng hơn', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p34', name: 'Kẻ Mộng Mơ', description: 'Giao diện có thêm hiệu ứng sao lấp lánh', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p35', name: 'Bậc Thầy Quy Hoạch', description: '+20% EXP khi giải bài tập Quy Hoạch Động', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p36', name: 'Kẻ Săn Bóng Đêm', description: 'Chế độ Dark Mode xịn hơn', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p37', name: 'Người Kể Chuyện', description: 'Mở khóa cốt truyện ẩn của các nhân vật', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p38', name: 'Kẻ Hủy Diệt Bug', description: 'Tự động format code khi submit', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p39', name: 'Bậc Thầy Chuỗi', description: '+10% EXP khi giải bài tập Xử Lý Chuỗi', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p40', name: 'Kẻ Săn Kho Báu', description: '+1 Spin mỗi tuần', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p41', name: 'Người Canh Gác', description: 'Nhắc nhở học tập mỗi ngày', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p42', name: 'Kẻ Thách Thức', description: 'Mở khóa các bài tập siêu khó', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p43', name: 'Bậc Thầy Toán Học', description: '+10% EXP khi giải bài tập Toán', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p44', name: 'Kẻ Săn Tiền Thưởng II', description: '+3 EXP bonus mỗi bài học', rarity: 'Uncommon', color: 'bg-green-500' },
  { id: 'p45', name: 'Người Chữa Lành', description: 'Hồi phục 10% thể lực (nếu có)', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p46', name: 'Kẻ Săn Gió', description: 'Chuyển trang nhanh hơn', rarity: 'Common', color: 'bg-gray-500' },
  { id: 'p47', name: 'Bậc Thầy Đệ Quy', description: '+15% EXP khi giải bài tập Đệ Quy', rarity: 'Rare', color: 'bg-blue-500' },
  { id: 'p48', name: 'Kẻ Săn Linh Hồn', description: 'Hấp thụ EXP từ các bài tập đã làm', rarity: 'Epic', color: 'bg-purple-500' },
  { id: 'p49', name: 'Người Kiến Tạo', description: 'Cho phép tạo bài tập riêng', rarity: 'Legendary', color: 'bg-yellow-500' },
  { id: 'p50', name: 'Kẻ Săn Thần Thoại', description: '+100% tỷ lệ ra đồ Legendary (chỉ áp dụng 1 lần)', rarity: 'Legendary', color: 'bg-yellow-500' }
];

let content = fs.readFileSync('src/store/gameStore.ts', 'utf8');
const start = content.indexOf('export const PERKS: Perk[] = [');
const end = content.indexOf('];', start) + 2;

const newPerksString = 'export const PERKS: Perk[] = [\n' + newPerks.map(p => `  { id: '${p.id}', name: '${p.name}', description: '${p.description}', rarity: '${p.rarity}', color: '${p.color}' }`).join(',\n') + '\n];';

content = content.substring(0, start) + newPerksString + content.substring(end);

// Update weights
const weightsStart = content.indexOf('const weights = [');
const weightsEnd = content.indexOf('];', weightsStart) + 2;

const newWeightsString = `const weights = [
          { rarity: 'Common', weight: 60 },
          { rarity: 'Uncommon', weight: 25 },
          { rarity: 'Rare', weight: 13.5 },
          { rarity: 'Epic', weight: 1 },
          { rarity: 'Legendary', weight: 0.5 }
        ];`;

content = content.substring(0, weightsStart) + newWeightsString + content.substring(weightsEnd);

fs.writeFileSync('src/store/gameStore.ts', content);
console.log('Updated gameStore.ts');
