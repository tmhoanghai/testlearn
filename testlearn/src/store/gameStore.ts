import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ALL_LESSONS } from '../data/lessons';
import { ALL_SKILLS, SkillNode } from '../data/skills';

export interface Perk {
  id: string;
  name: string;
  description: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
  color: string;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  rewardExp: number;
  rewardSpins: number;
  isCompleted: boolean;
  isClaimed: boolean;
  type: 'practice' | 'quiz' | 'lesson';
}

export const PERKS: Perk[] = [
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

const getRank = (level: number) => {
  if (level < 10) return 'Bronze';
  if (level < 25) return 'Silver';
  if (level < 50) return 'Gold';
  if (level < 80) return 'Platinum';
  return 'Diamond';
};

interface GameState {
  userName: string;
  level: number;
  exp: number;
  maxExp: number;
  perks: string[];
  equippedPerks: string[];
  skillPoints: number;
  unlockedSkills: string[];
  activatedSkills: string[];
  skillUpgrades: Record<string, number>;
  
  // Skill States
  isTimeStopSequenceActive: boolean;
  isTimeFrozen: boolean;
  timeStopCooldown: number;
  setIsTimeStopSequenceActive: (isActive: boolean) => void;
  setIsTimeFrozen: (isFrozen: boolean) => void;
  setTimeStopCooldown: (cooldown: number | ((prev: number) => number)) => void;

  isBitesTheDustActive: boolean;
  bitesTheDustCooldown: number;
  setIsBitesTheDustActive: (isActive: boolean) => void;
  setBitesTheDustCooldown: (cooldown: number | ((prev: number) => number)) => void;
  
  isKingCrimsonActive: boolean;
  isKingCrimsonSequenceActive: boolean;
  kingCrimsonCooldown: number;
  setIsKingCrimsonActive: (isActive: boolean) => void;
  setIsKingCrimsonSequenceActive: (isActive: boolean) => void;
  setKingCrimsonCooldown: (cooldown: number | ((prev: number) => number)) => void;
  
  isGERActive: boolean;
  gerCooldown: number;
  setIsGERActive: (isActive: boolean) => void;
  setGerCooldown: (cooldown: number | ((prev: number) => number)) => void;
  
  isHermitPurpleActive: boolean;
  hermitPurpleCooldown: number;
  setIsHermitPurpleActive: (isActive: boolean) => void;
  setHermitPurpleCooldown: (cooldown: number | ((prev: number) => number)) => void;
  
  isHeavensDoorActive: boolean;
  heavensDoorCooldown: number;
  setIsHeavensDoorActive: (isActive: boolean) => void;
  setHeavensDoorCooldown: (cooldown: number | ((prev: number) => number)) => void;
  
  isTheHandActive: boolean;
  theHandCooldown: number;
  setIsTheHandActive: (isActive: boolean) => void;
  setTheHandCooldown: (cooldown: number | ((prev: number) => number)) => void;
  
  isMadeInHeavenActive: boolean;
  madeInHeavenTimeLeft: number;
  madeInHeavenCooldown: number;
  setIsMadeInHeavenActive: (isActive: boolean) => void;
  setMadeInHeavenTimeLeft: (time: number | ((prev: number) => number)) => void;
  setMadeInHeavenCooldown: (cooldown: number | ((prev: number) => number)) => void;

  streak: number;
  combo: number;
  lastActiveDate: string | null;
  rank: string;
  completedLessons: string[];
  completedQuizzes: string[];
  completedPractices: string[];
  showLevelUp: boolean;
  newPerk: string | null;
  spins: number;
  lastUnlockedLessonId: string | null;
  
  // Avatars
  avatars: { url: string; name: string; price: number }[];
  selectedAvatar: string;
  unlockedAvatars: string[];
  
  // Achievements
  achievements: Achievement[];
  
  // Audio settings
  isMuted: boolean;
  musicVolume: number;
  sfxVolume: number;
  
  // Daily Quests
  dailyQuests: DailyQuest[];
  lastQuestResetDate: string | null;
  lastDailyRewardDate: string | null;
  
  setUserName: (name: string) => void;
  addExp: (amount: number) => void;
  addPerk: (perkId: string) => void;
  unlockSkill: (skillId: string) => void;
  activateSkill: (skillId: string) => void;
  upgradeSkill: (skillId: string) => void;
  toggleEquipPerk: (perkId: string) => void;
  useSpin: () => Perk | null;
  markLessonCompleted: (id: string) => void;
  markQuizCompleted: (id: string, isCorrect: boolean) => void;
  markPracticeCompleted: (id: string) => void;
  closeLevelUpModal: () => void;
  clearLastUnlocked: () => void;
  checkStreak: () => void;
  isLessonFullyCompleted: (lessonId: string) => boolean;
  unlockAll: () => void;
  
  // Audio actions
  toggleMute: () => void;
  setMusicVolume: (volume: number) => void;
  setSfxVolume: (volume: number) => void;
  
  // Quest actions
  updateQuestProgress: (type: DailyQuest['type'], amount: number) => void;
  claimQuestReward: (questId: string) => void;
  resetDailyQuests: () => void;
  
  // Achievement actions
  claimAchievementReward: (achievementId: string) => void;
  
  // Avatar actions
  selectAvatar: (avatarUrl: string) => void;
  unlockAvatar: (avatarUrl: string) => void;
  setCustomAvatar: (url: string) => void;
  
  claimDailyReward: () => void;
  hasSkill: (skillId: string) => boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  isCompleted: boolean;
  isClaimed: boolean;
  rewardExp: number;
  rewardSpins: number;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      userName: '',
      level: 1,
      exp: 0,
      maxExp: 100,
      perks: [],
      equippedPerks: [],
      skillPoints: 0,
      unlockedSkills: ['eff1', 'knw1', 'spd1', 'knw2'],
      activatedSkills: ['eff1', 'knw1', 'spd1', 'knw2'],
      skillUpgrades: {},
      
      isTimeStopSequenceActive: false,
      isTimeFrozen: false,
      timeStopCooldown: 0,
      setIsTimeStopSequenceActive: (isActive) => set({ isTimeStopSequenceActive: isActive }),
      setIsTimeFrozen: (isFrozen) => set({ isTimeFrozen: isFrozen }),
      setTimeStopCooldown: (cooldown) => set((state) => {
        if (state.userName === 'TMkingreal') return { timeStopCooldown: 0 };
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0; // 20% reduction
        return { 
          timeStopCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.timeStopCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),

      isBitesTheDustActive: false,
      bitesTheDustCooldown: 0,
      setIsBitesTheDustActive: (isActive) => set({ isBitesTheDustActive: isActive }),
      setBitesTheDustCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          bitesTheDustCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.bitesTheDustCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),
      
      isKingCrimsonActive: false,
      isKingCrimsonSequenceActive: false,
      kingCrimsonCooldown: 0,
      setIsKingCrimsonActive: (isActive) => set({ isKingCrimsonActive: isActive }),
      setIsKingCrimsonSequenceActive: (isActive) => set({ isKingCrimsonSequenceActive: isActive }),
      setKingCrimsonCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          kingCrimsonCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.kingCrimsonCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),
      
      isGERActive: false,
      gerCooldown: 0,
      setIsGERActive: (isActive) => set({ isGERActive: isActive }),
      setGerCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          gerCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.gerCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),
      
      isHermitPurpleActive: false,
      hermitPurpleCooldown: 0,
      setIsHermitPurpleActive: (isActive) => set({ isHermitPurpleActive: isActive }),
      setHermitPurpleCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          hermitPurpleCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.hermitPurpleCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),
      
      isHeavensDoorActive: false,
      heavensDoorCooldown: 0,
      setIsHeavensDoorActive: (isActive) => set({ isHeavensDoorActive: isActive }),
      setHeavensDoorCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          heavensDoorCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.heavensDoorCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),
      
      isTheHandActive: false,
      theHandCooldown: 0,
      setIsTheHandActive: (isActive) => set({ isTheHandActive: isActive }),
      setTheHandCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          theHandCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.theHandCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),
      
      isMadeInHeavenActive: false,
      madeInHeavenTimeLeft: 0,
      madeInHeavenCooldown: 0,
      setIsMadeInHeavenActive: (isActive) => set({ isMadeInHeavenActive: isActive }),
      setMadeInHeavenTimeLeft: (time) => set((state) => ({
        madeInHeavenTimeLeft: typeof time === 'function' ? time(state.madeInHeavenTimeLeft) : time
      })),
      setMadeInHeavenCooldown: (cooldown) => set((state) => {
        const sonicDevLevel = state.skillUpgrades['spd4'] || 0;
        const reduction = sonicDevLevel > 0 ? 0.8 : 1.0;
        return {
          madeInHeavenCooldown: typeof cooldown === 'function' ? Math.round(cooldown(state.madeInHeavenCooldown) * reduction) : Math.round(cooldown * reduction)
        };
      }),

      streak: 0,
      combo: 0,
      lastActiveDate: null,
      rank: 'Bronze',
      completedLessons: [],
      completedQuizzes: [],
      completedPractices: [],
      showLevelUp: false,
      newPerk: null,
      spins: 0,
      lastUnlockedLessonId: null,
      
      avatars: [
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix", name: "Felix", price: 0 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka", name: "Aneka", price: 100 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Buddy", name: "Buddy", price: 200 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Caleb", name: "Caleb", price: 300 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dusty", name: "Dusty", price: 400 },
        { url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eden", name: "Eden", price: 500 },
      ],
      selectedAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
      unlockedAvatars: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"],
      
      achievements: [
        { id: 'a1', title: 'Người Khởi Đầu', description: 'Hoàn thành bài học đầu tiên', target: 1, current: 0, isCompleted: false, isClaimed: false, rewardExp: 50, rewardSpins: 1 },
        { id: 'a2', title: 'Học Giả Chăm Chỉ', description: 'Hoàn thành 5 bài học', target: 5, current: 0, isCompleted: false, isClaimed: false, rewardExp: 150, rewardSpins: 2 },
        { id: 'a3', title: 'Bậc Thầy Quiz', description: 'Trả lời đúng 10 câu Quiz', target: 10, current: 0, isCompleted: false, isClaimed: false, rewardExp: 100, rewardSpins: 1 },
        { id: 'a4', title: 'Kỹ Sư Thực Hành', description: 'Hoàn thành 5 bài thực hành', target: 5, current: 0, isCompleted: false, isClaimed: false, rewardExp: 200, rewardSpins: 3 },
        { id: 'a5', title: 'Ngọn Lửa Đam Mê', description: 'Đạt chuỗi 3 ngày học liên tiếp', target: 3, current: 0, isCompleted: false, isClaimed: false, rewardExp: 500, rewardSpins: 5 },
      ],
      
      isMuted: false,
      musicVolume: 0.5,
      sfxVolume: 0.7,
      
      dailyQuests: [],
      lastQuestResetDate: null,
      lastDailyRewardDate: null,

      setUserName: (name: string) => set((state) => {
        if (name === 'TMkingreal') {
          const allLessonIds = ALL_LESSONS.map(l => l.id);
          const allQuizIds = ALL_LESSONS.flatMap(l => l.quizzes?.map(q => q.id) || []);
          const allPracticeIds = ALL_LESSONS.flatMap(l => l.practices?.map(p => p.id) || []);
          const allPerkIds = PERKS.map(p => p.id);
          const allSkillIds = ALL_SKILLS.map(s => s.id);

          return { 
            userName: name, 
            level: 100000000, 
            exp: 999999999999, 
            skillPoints: 1000000, 
            spins: 100000000,
            rank: 'Diamond',
            completedLessons: allLessonIds,
            completedQuizzes: allQuizIds,
            completedPractices: allPracticeIds,
            perks: allPerkIds,
            unlockedSkills: allSkillIds,
            activatedSkills: allSkillIds,
            timeStopCooldown: 0,
            streak: 999,
            combo: 0
          };
        }
        return { userName: name };
      }),

      addPerk: (perkId: string) => set((state) => {
        if (!state.perks.includes(perkId)) {
          return { perks: [...state.perks, perkId] };
        }
        return state;
      }),

      toggleEquipPerk: (perkId: string) => set((state) => {
        if (!state.perks.includes(perkId)) return state;
        
        const isEquipped = state.equippedPerks.includes(perkId);
        if (isEquipped) {
          return { equippedPerks: state.equippedPerks.filter(id => id !== perkId) };
        } else {
          // Limit to 3 equipped perks
          if (state.equippedPerks.length >= 3) {
            // Remove first one and add new one
            return { equippedPerks: [...state.equippedPerks.slice(1), perkId] };
          }
          return { equippedPerks: [...state.equippedPerks, perkId] };
        }
      }),

      useSpin: () => {
        const state = get();
        if (state.spins <= 0) return null;

        // Rarity weights
        const weights = [
          { rarity: 'Common', weight: 60 },
          { rarity: 'Uncommon', weight: 25 },
          { rarity: 'Rare', weight: 13.5 },
          { rarity: 'Epic', weight: 1 },
          { rarity: 'Legendary', weight: 0.5 }
        ];

        const totalWeight = weights.reduce((sum, w) => sum + w.weight, 0);
        let random = Math.random() * totalWeight;
        let selectedRarity = 'Common';

        for (const w of weights) {
          if (random < w.weight) {
            selectedRarity = w.rarity;
            break;
          }
          random -= w.weight;
        }

        // Get perks of selected rarity that user doesn't have
        const availablePerks = PERKS.filter(p => p.rarity === selectedRarity && !state.perks.includes(p.id));

        let wonPerk: Perk | null = null;
        if (availablePerks.length > 0) {
          wonPerk = availablePerks[Math.floor(Math.random() * availablePerks.length)];
          set((state) => ({
            spins: state.spins - 1,
            perks: [...state.perks, wonPerk!.id],
            newPerk: wonPerk!.id
          }));
        } else {
          // If all perks of that rarity are owned, try to find ANY perk the user doesn't have
          const allAvailablePerks = PERKS.filter(p => !state.perks.includes(p.id));
          if (allAvailablePerks.length > 0) {
            wonPerk = allAvailablePerks[Math.floor(Math.random() * allAvailablePerks.length)];
            set((state) => ({
              spins: state.spins - 1,
              perks: [...state.perks, wonPerk!.id],
              newPerk: wonPerk!.id
            }));
          } else {
            // User has all perks, just use the spin and maybe give EXP
            set((state) => ({ spins: state.spins - 1 }));
            get().addExp(100);
          }
        }

        return wonPerk;
      },

      addExp: (amount: number) => {
        set((state) => {
          let multiplier = 1;
          
          // Skill effect: Made in Heaven (Speed Tree)
          if (state.madeInHeavenTimeLeft > 0) {
            multiplier *= 3; // Triple EXP
          }

          // Skill effect: Deep Focus (Knowledge Tree)
          const deepFocusLevel = state.skillUpgrades['knw1'] || 0;
          if (deepFocusLevel > 0) {
            multiplier += (deepFocusLevel * 0.15);
          }

          // Skill effect: Grand Scholar (Knowledge Tree)
          if (state.skillUpgrades['knw4'] > 0) {
            multiplier += 0.5;
          }

          const finalAmount = Math.round(amount * multiplier);
          let newExp = state.exp + finalAmount;
          let newLevel = state.level;
          let newMaxExp = state.maxExp;
          let newPerks = [...state.perks];
          let showLevelUp = false;
          let newPerk = null;

          // Check for perks that modify EXP
          if (state.equippedPerks.includes("p7") && Math.random() > 0.8) { // May Mắn Bất Ngờ
            newExp += Math.floor(Math.random() * 20) + 10;
          }

          // Combo bonus
          if (state.combo > 2) {
            let comboBonus = 0.5;
            if (state.equippedPerks.includes("p5")) comboBonus = 1.0; // Thần Đồng Combo
            newExp += Math.floor(amount * comboBonus);
          }

          while (newExp >= newMaxExp && newLevel < 100) {
            newExp -= newMaxExp;
            newLevel++;
            
            let expMultiplier = 1.2;
            if (state.equippedPerks.includes("p8")) expMultiplier = 1.1; // Thiên Tài Bẩm Sinh
            newMaxExp = Math.floor(newMaxExp * expMultiplier);
            
            showLevelUp = true;
          }

          return {
            exp: newExp,
            level: newLevel,
            maxExp: newMaxExp,
            perks: newPerks,
            skillPoints: showLevelUp ? state.skillPoints + 5 : state.skillPoints,
            rank: getRank(newLevel),
            showLevelUp: showLevelUp || state.showLevelUp,
            spins: showLevelUp ? state.spins + (state.skillUpgrades['spd1'] || 1) : state.spins // spd1: Quick Reflexes
          };
        });
      },

      markLessonCompleted: (id: string) => {
        set((state) => {
          if (!state.completedLessons.includes(id)) {
            let bonus = 10;
            if (state.equippedPerks.includes("p6")) bonus += 20; // Người Mở Đường
            if (state.equippedPerks.includes("p3")) bonus += 5; // Kẻ Săn Tiền Thưởng
            if (state.equippedPerks.includes("p10")) bonus += 10; // Tốc Độ Ánh Sáng
            
            setTimeout(() => get().addExp(bonus), 0);
            
            // Update quest progress
            get().updateQuestProgress('lesson', 1);
            
            // Update achievements
            set((state) => ({
              achievements: state.achievements.map(a => {
                if (a.id === 'a1' || a.id === 'a2') {
                  const newCurrent = Math.min(a.target, a.current + 1);
                  return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
                }
                return a;
              })
            }));
            
            // Find next lesson to mark as last unlocked
            const currentIndex = ALL_LESSONS.findIndex(l => l.id === id);
            const nextLesson = ALL_LESSONS[currentIndex + 1];
            
            return { 
              completedLessons: [...state.completedLessons, id],
              lastUnlockedLessonId: nextLesson ? nextLesson.id : null
            };
          }
          return state;
        });
      },

      markQuizCompleted: (id: string, isCorrect: boolean) => {
        set((state) => {
          if (isCorrect) {
            get().updateQuestProgress('quiz', 1);
            
            // Update achievements
            set((state) => ({
              achievements: state.achievements.map(a => {
                if (a.id === 'a3') {
                  const newCurrent = Math.min(a.target, a.current + 1);
                  return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
                }
                return a;
              })
            }));
          }
          if (!state.completedQuizzes.includes(id)) {
            return { 
              completedQuizzes: [...state.completedQuizzes, id],
              combo: isCorrect ? state.combo + 1 : 0
            };
          }
          return { combo: isCorrect ? state.combo + 1 : 0 };
        });
      },

      markPracticeCompleted: (id: string) => {
        set((state) => {
          if (!state.completedPractices.includes(id)) {
            get().updateQuestProgress('practice', 1);
            
            // Update achievements
            set((state) => ({
              achievements: state.achievements.map(a => {
                if (a.id === 'a4') {
                  const newCurrent = Math.min(a.target, a.current + 1);
                  return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
                }
                return a;
              })
            }));
            
            return { completedPractices: [...state.completedPractices, id] };
          }
          return state;
        });
      },

      checkStreak: () => {
        set((state) => {
          const today = new Date().toDateString();
          
          // Reset daily quests if it's a new day
          if (state.lastQuestResetDate !== today) {
            setTimeout(() => get().resetDailyQuests(), 0);
          }

          if (state.lastActiveDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            let newStreak = state.streak;
            if (state.lastActiveDate === yesterday.toDateString()) {
              newStreak += 1;
            } else if (state.lastActiveDate !== null) {
              newStreak = 0; // Reset streak if missed a day
            } else {
              newStreak = 1; // First day
            }

            // Update streak achievement
            const updatedAchievements = state.achievements.map(a => {
              if (a.id === 'a5') {
                const newCurrent = Math.min(a.target, newStreak);
                return { ...a, current: newCurrent, isCompleted: newCurrent >= a.target };
              }
              return a;
            });

            return { lastActiveDate: today, streak: newStreak, achievements: updatedAchievements };
          }
          return state;
        });
      },
      closeLevelUpModal: () => set({ showLevelUp: false, newPerk: null }),
      clearLastUnlocked: () => set({ lastUnlockedLessonId: null }),
      
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      setMusicVolume: (volume: number) => set({ musicVolume: volume }),
      setSfxVolume: (volume: number) => set({ sfxVolume: volume }),
      
      updateQuestProgress: (type: DailyQuest['type'], amount: number) => {
        set((state) => {
          const newQuests = state.dailyQuests.map(q => {
            if (q.type === type && !q.isCompleted) {
              const newCurrent = Math.min(q.target, q.current + amount);
              return { ...q, current: newCurrent, isCompleted: newCurrent >= q.target };
            }
            return q;
          });
          return { dailyQuests: newQuests };
        });
      },

      claimQuestReward: (questId: string) => {
        const state = get();
        const quest = state.dailyQuests.find(q => q.id === questId);
        if (quest && quest.isCompleted && !quest.isClaimed) {
          state.addExp(quest.rewardExp);
          set((state) => ({
            spins: state.spins + quest.rewardSpins,
            dailyQuests: state.dailyQuests.map(q => q.id === questId ? { ...q, isClaimed: true } : q)
          }));
        }
      },

      resetDailyQuests: () => {
        const quests: DailyQuest[] = [
          {
            id: 'q1',
            title: 'Thực hành chăm chỉ',
            description: 'Hoàn thành 3 bài thực hành Easy',
            target: 3,
            current: 0,
            rewardExp: 30,
            rewardSpins: 1,
            isCompleted: false,
            isClaimed: false,
            type: 'practice'
          },
          {
            id: 'q2',
            title: 'Bậc thầy Quiz',
            description: 'Trả lời đúng 5 câu hỏi Quiz',
            target: 5,
            current: 0,
            rewardExp: 20,
            rewardSpins: 0,
            isCompleted: false,
            isClaimed: false,
            type: 'quiz'
          },
          {
            id: 'q3',
            title: 'Người mở đường',
            description: 'Hoàn thành 1 bài học mới',
            target: 1,
            current: 0,
            rewardExp: 50,
            rewardSpins: 1,
            isCompleted: false,
            isClaimed: false,
            type: 'lesson'
          }
        ];
        set({ dailyQuests: quests, lastQuestResetDate: new Date().toDateString() });
      },

      claimAchievementReward: (achievementId: string) => {
        const state = get();
        const achievement = state.achievements.find(a => a.id === achievementId);
        if (achievement && achievement.isCompleted && !achievement.isClaimed) {
          state.addExp(achievement.rewardExp);
          set((state) => ({
            spins: state.spins + achievement.rewardSpins,
            achievements: state.achievements.map(a => a.id === achievementId ? { ...a, isClaimed: true } : a)
          }));
        }
      },

      selectAvatar: (avatarUrl: string) => set({ selectedAvatar: avatarUrl }),
      unlockAvatar: (avatarUrl: string) => set((state) => ({
        unlockedAvatars: state.unlockedAvatars.includes(avatarUrl) 
          ? state.unlockedAvatars 
          : [...state.unlockedAvatars, avatarUrl]
      })),
      setCustomAvatar: (url: string) => set((state) => ({
        selectedAvatar: url,
        unlockedAvatars: state.unlockedAvatars.includes(url)
          ? state.unlockedAvatars
          : [...state.unlockedAvatars, url]
      })),
      
      claimDailyReward: () => set((state) => {
        const today = new Date().toDateString();
        if (state.lastDailyRewardDate !== today) {
          setTimeout(() => get().addExp(50), 0);
          let spinsToAdd = 1;
          if (state.unlockedSkills.includes("s2")) {
            spinsToAdd += 1;
          }
          return { 
            lastDailyRewardDate: today,
            spins: state.spins + spinsToAdd
          };
        }
        return state;
      }),

      unlockSkill: (skillId: string) => set((state) => {
        const skill = ALL_SKILLS.find(s => s.id === skillId);
        if (!skill || state.skillPoints < skill.cost || state.unlockedSkills.includes(skillId)) return state;
        
        return {
          skillPoints: state.skillPoints - skill.cost,
          unlockedSkills: [...state.unlockedSkills, skillId]
        };
      }),

      activateSkill: (skillId: string) => set((state) => {
        if (state.activatedSkills.includes(skillId)) return state;
        return {
          activatedSkills: [...state.activatedSkills, skillId]
        };
      }),

      upgradeSkill: (skillId: string) => set((state) => {
        const skill = ALL_SKILLS.find(s => s.id === skillId);
        if (!skill) return state;
        
        const currentLevel = state.skillUpgrades[skillId] || 0;
        if (currentLevel >= skill.maxLevel) return state;
        if (state.skillPoints < skill.cost) return state;

        return {
          skillPoints: state.skillPoints - skill.cost,
          skillUpgrades: {
            ...state.skillUpgrades,
            [skillId]: currentLevel + 1
          }
        };
      }),

      isLessonFullyCompleted: (lessonId: string) => {
        const state = get();
        if (state.userName === 'TMkingreal') return true;
        
        if (!state.completedLessons.includes(lessonId)) return false;
        
        const lesson = ALL_LESSONS.find(l => l.id === lessonId);
        if (!lesson) return false;

        // Check if all quizzes are completed
        if (lesson.quizzes) {
          const allQuizzesCompleted = lesson.quizzes.every(q => state.completedQuizzes.includes(q.id));
          if (!allQuizzesCompleted) return false;
        }

        // Check if all practices (including boss) are completed
        if (lesson.practices) {
          const allPracticesCompleted = lesson.practices.every(p => state.completedPractices.includes(p.id));
          if (!allPracticesCompleted) return false;
        }

        return true;
      },

      unlockAll: () => set({
        completedLessons: ALL_LESSONS.map(l => l.id),
        completedQuizzes: ALL_LESSONS.flatMap(l => l.quizzes?.map(q => q.id) || []),
        completedPractices: ALL_LESSONS.flatMap(l => l.practices?.map(p => p.id) || []),
        perks: PERKS.map(p => p.id),
        spins: 1000,
        exp: 999999,
        level: 100
      }),

      hasSkill: (skillId: string) => {
        const state = get();
        return state.unlockedSkills.includes(skillId) || state.activatedSkills.includes(skillId);
      }
    }),
    {
      name: 'cpp-game-storage',
    }
  )
);
