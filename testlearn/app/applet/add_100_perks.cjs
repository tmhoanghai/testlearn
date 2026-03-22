const fs = require('fs');

const RARITY_COLORS = {
  Common: '#9CA3AF',
  Uncommon: '#10B981',
  Rare: '#3B82F6',
  Epic: '#8B5CF6',
  Legendary: '#F59E0B',
};

const rarities = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
const effects = ['xp_boost', 'cooldown_reduction', 'remove_wrong_answer', 'shield', 'double_reward', 'instant_hint', 'luck_boost', 'auto_fix', 'time_extend', 'score_multiplier'];

const adjectives = ['Siêu', 'Đại', 'Tuyệt đỉnh', 'Thần tốc', 'Bí ẩn', 'Huyền thoại', 'Vô cực', 'Tối thượng', 'Bất diệt', 'Hoàn hảo', 'Cổ ngữ', 'Hắc ám', 'Ánh sáng', 'Tinh tú', 'Hỗn mang'];
const nouns = ['Trí tuệ', 'Sức mạnh', 'Tốc độ', 'May mắn', 'Phòng thủ', 'Tấn công', 'Tầm nhìn', 'Ký ức', 'Phản xạ', 'Sáng tạo', 'Thuật toán', 'Cấu trúc', 'Biến số', 'Hàm số', 'Vòng lặp'];

const perks = [];

// Keep the first 8 original perks
perks.push(
  { id: 'p1', name: 'Tư duy nhanh', description: 'Giảm thời gian chờ giữa các câu hỏi.', rarity: 'Common', effect: 'cooldown_reduction' },
  { id: 'p2', name: 'Mắt đại bàng', description: 'Loại bỏ một đáp án sai trong câu hỏi trắc nghiệm.', rarity: 'Uncommon', effect: 'remove_wrong_answer' },
  { id: 'p3', name: 'Học giả uyên bác', description: 'Nhận thêm 20% điểm kinh nghiệm khi hoàn thành bài học.', rarity: 'Rare', effect: 'xp_boost' },
  { id: 'p4', name: 'Khiên bảo vệ', description: 'Bỏ qua một lần trả lời sai mà không bị trừ điểm.', rarity: 'Epic', effect: 'shield' },
  { id: 'p5', name: 'Bàn tay Midas', description: 'Nhận gấp đôi phần thưởng từ các thử thách khó.', rarity: 'Legendary', effect: 'double_reward' },
  { id: 'p6', name: 'Ghi nhớ siêu tốc', description: 'Mở khóa gợi ý ngay lập tức cho mọi bài tập.', rarity: 'Epic', effect: 'instant_hint' },
  { id: 'p7', name: 'May mắn mỉm cười', description: 'Tăng 10% tỉ lệ nhận được Perk hiếm hơn trong lần quay tới.', rarity: 'Rare', effect: 'luck_boost' },
  { id: 'p8', name: 'Tập trung cao độ', description: 'Tự động sửa các lỗi cú pháp nhỏ trong code.', rarity: 'Legendary', effect: 'auto_fix' }
);

// Generate 92 more perks
for (let i = 9; i <= 100; i++) {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const rarity = rarities[Math.floor(Math.random() * rarities.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];
  
  let desc = '';
  switch (effect) {
    case 'xp_boost': desc = `Tăng ${Math.floor(Math.random() * 50 + 10)}% EXP nhận được.`; break;
    case 'cooldown_reduction': desc = `Giảm ${Math.floor(Math.random() * 30 + 5)}% thời gian chờ.`; break;
    case 'remove_wrong_answer': desc = `Loại bỏ ${Math.floor(Math.random() * 2 + 1)} đáp án sai.`; break;
    case 'shield': desc = `Chặn ${Math.floor(Math.random() * 3 + 1)} lần trả lời sai.`; break;
    case 'double_reward': desc = `Nhân ${Math.floor(Math.random() * 3 + 2)} phần thưởng.`; break;
    case 'instant_hint': desc = `Mở khóa ${Math.floor(Math.random() * 3 + 1)} gợi ý miễn phí.`; break;
    case 'luck_boost': desc = `Tăng ${Math.floor(Math.random() * 20 + 5)}% may mắn.`; break;
    case 'auto_fix': desc = `Tự động sửa ${Math.floor(Math.random() * 5 + 1)} lỗi code.`; break;
    case 'time_extend': desc = `Thêm ${Math.floor(Math.random() * 60 + 10)} giây làm bài.`; break;
    case 'score_multiplier': desc = `Nhân ${Math.floor(Math.random() * 5 + 2)} điểm số.`; break;
  }

  perks.push({
    id: `p${i}`,
    name: `${adj} ${noun}`,
    description: desc,
    rarity: rarity,
    effect: effect
  });
}

let fileContent = `export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';

export interface Perk {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  effect: string;
  color: string;
}

export const RARITY_COLORS: Record<Rarity, string> = {
  Common: '#9CA3AF', // Gray
  Uncommon: '#10B981', // Green
  Rare: '#3B82F6', // Blue
  Epic: '#8B5CF6', // Purple
  Legendary: '#F59E0B', // Yellow/Gold
};

export const ALL_PERKS: Perk[] = [\n`;

perks.forEach((p, index) => {
  fileContent += `  {
    id: '${p.id}',
    name: '${p.name}',
    description: '${p.description}',
    rarity: '${p.rarity}',
    effect: '${p.effect}',
    color: RARITY_COLORS.${p.rarity},
  }`;
  if (index < perks.length - 1) fileContent += ',\n';
});

fileContent += '\n];\n';

fs.writeFileSync('src/data/perks.ts', fileContent);
console.log('Generated 100 perks');
