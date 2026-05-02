// ============ EDUVIET PRODUCT DATA ============
const STUDENT = {
  name: 'Minh Anh',
  grade: 'Lớp 11',
  streak: 6,
  points: 1840,
  level: 12,
  weeklyCompletion: 86,
  weeklyScore: 78,
  timeSpent: 238,
  consistency: 92,
  tickets: 7,
  fragments: 4,
  boostPercent: 8,
  accuracyTrend: [52, 58, 63, 69, 74, 78],
};

const SKILLS = [
  { id: 'algebra', name: 'Đại số', score: 82, improvement: 30, status: 'strength' },
  { id: 'functions', name: 'Hàm số', score: 74, improvement: 18, status: 'stable' },
  { id: 'electricity', name: 'Điện học', score: 61, improvement: 9, status: 'weak' },
  { id: 'writing', name: 'Viết luận', score: 68, improvement: 14, status: 'weak' },
];

const TEACHERS = [
  { id: 1, name: 'Nguyễn Văn An', subject: 'Toán học', school: 'THPT Chuyên Lê Hồng Phong', degree: 'Thạc sĩ Toán - ĐH Sư phạm TP.HCM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher1', rating: 4.9, students: 2340, videos: 45, outcome: 28 },
  { id: 2, name: 'Trần Thị Bích', subject: 'Vật lý', school: 'THPT Chuyên Trần Đại Nghĩa', degree: 'Tiến sĩ Vật lý - ĐH Bách Khoa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher2', rating: 4.8, students: 1890, videos: 38, outcome: 23 },
  { id: 3, name: 'Lê Minh Tuấn', subject: 'Hóa học', school: 'THPT Nguyễn Thượng Hiền', degree: 'Thạc sĩ Hóa - ĐH KHTN', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher3', rating: 4.7, students: 1560, videos: 32, outcome: 19 },
  { id: 4, name: 'Phạm Hoàng Mai', subject: 'Ngữ văn', school: 'THPT Gia Định', degree: 'Thạc sĩ Văn học - ĐH KHXH&NV', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher4', rating: 4.9, students: 2100, videos: 50, outcome: 25 },
];

const COURSES = [
  { id: 1, name: 'Hàm số trong đời sống', subject: 'Toán học', grade: 'Lớp 11', teacherId: 1, thumbnail: '📈', lessons: 7, duration: '7 phút', students: 1250, rating: 4.9, price: 'Miễn phí', tags: ['Nổi bật', 'Roadmap'], description: 'Hiểu hàm số qua giá xe công nghệ, nhiệt độ và doanh thu.' },
  { id: 2, name: 'Điện học quanh em', subject: 'Vật lý', grade: 'Lớp 11', teacherId: 2, thumbnail: '⚡', lessons: 6, duration: '6 phút', students: 890, rating: 4.8, price: 'Miễn phí', tags: ['Roadmap'], description: 'Dòng điện, điện trở và công suất qua pin điện thoại và thiết bị gia đình.' },
  { id: 3, name: 'Oxi hóa - khử dễ nhớ', subject: 'Hóa học', grade: 'Lớp 10', teacherId: 3, thumbnail: '🧪', lessons: 5, duration: '5 phút', students: 720, rating: 4.7, price: 'Miễn phí', tags: ['Nổi bật'], description: 'Nhìn phản ứng hóa học như trao đổi electron trong đời sống.' },
  { id: 4, name: 'Viết đoạn nghị luận 200 chữ', subject: 'Ngữ văn', grade: 'Lớp 12', teacherId: 4, thumbnail: '✍️', lessons: 6, duration: '6 phút', students: 1100, rating: 4.9, price: 'Miễn phí', tags: ['Nổi bật'], description: 'Công thức viết nhanh, rõ luận điểm, có ví dụ thật.' },
  { id: 5, name: 'IELTS Foundation Sprint', subject: 'Tiếng Anh', grade: 'Lớp 10-12', teacherId: 4, thumbnail: '🌍', lessons: 10, duration: '10 phút', students: 2100, rating: 4.8, price: 'Premium', tags: ['Premium'], description: 'Từ vựng, nghe ngắn và writing task theo từng kỹ năng.' },
];

const LESSONS = [
  { id: 1, courseId: 1, order: 1, title: 'Hàm số là gì?', duration: '00:52', skill: 'Hàm số', completed: true, score: 100, videoUrl: '', concept: 'Một đại lượng thay đổi kéo theo đại lượng khác.', realLife: 'Giá cước xe công nghệ tăng theo số km bạn đi.', questions: [1, 2] },
  { id: 2, courseId: 1, order: 2, title: 'Đọc đồ thị nhanh', duration: '00:48', skill: 'Hàm số', completed: true, score: 67, videoUrl: '', concept: 'Đồ thị cho thấy quan hệ tăng, giảm hoặc ổn định.', realLife: 'Biểu đồ nhiệt độ trong ngày giúp biết lúc nào nóng nhất.', questions: [3] },
  { id: 3, courseId: 1, order: 3, title: 'Tốc độ thay đổi', duration: '00:59', skill: 'Đạo hàm', completed: true, score: 75, videoUrl: '', concept: 'Tốc độ thay đổi cho biết một thứ đang tăng nhanh hay chậm.', realLife: 'Tốc độ xe máy là mức thay đổi quãng đường theo thời gian.', questions: [4] },
  { id: 4, courseId: 2, order: 1, title: 'Dòng điện giống dòng nước?', duration: '00:45', skill: 'Điện học', completed: true, score: 50, videoUrl: '', concept: 'Dòng điện là dòng chuyển dời có hướng của điện tích.', realLife: 'Dây sạc giống đường ống, dòng điện giống nước chảy qua.', questions: [5] },
  { id: 5, courseId: 4, order: 1, title: 'Luận điểm mạnh', duration: '00:55', skill: 'Viết luận', completed: false, score: 0, videoUrl: '', concept: 'Luận điểm tốt phải rõ ý, có phạm vi và có thể chứng minh.', realLife: 'Như khi thuyết phục bố mẹ cho đổi lịch học thêm.', questions: [6] },
];

const ROADMAP = [
  { day: 'Thứ 2', lessonId: 1, status: 'done' },
  { day: 'Thứ 3', lessonId: 2, status: 'done' },
  { day: 'Thứ 4', lessonId: 3, status: 'done' },
  { day: 'Thứ 5', lessonId: 4, status: 'done' },
  { day: 'Thứ 6', lessonId: 5, status: 'next' },
  { day: 'Thứ 7', lessonId: 1, status: 'locked', label: 'Ôn yếu điểm' },
  { day: 'CN', lessonId: 2, status: 'locked', label: 'Kiểm tra tuần' },
];

const QUIZZES = [
  { id: 1, title: 'Kiểm tra tuần: Hàm số & Điện học', subject: 'Liên môn', grade: 'Lớp 11', questions: 10, duration: 12, difficulty: 'Trung bình', date: '2026-05-03', icon: '🧠', threshold: 70, description: 'Đánh giá hiểu bài, phát hiện điểm yếu và mở điều kiện blind box.' },
  { id: 2, title: 'Mini quiz: Viết luận', subject: 'Ngữ văn', grade: 'Lớp 12', questions: 3, duration: 5, difficulty: 'Dễ', date: '2026-05-05', icon: '✍️', threshold: 70, description: 'Kiểm tra cấu trúc luận điểm, dẫn chứng và kết đoạn.' },
];

const QUIZ_QUESTIONS = [
  { quizId: 1, id: 1, skill: 'Hàm số', text: 'Nếu giá gửi xe là 5.000đ cố định và thêm 3.000đ mỗi giờ, tổng tiền phụ thuộc vào gì?', options: ['Số giờ gửi', 'Màu xe', 'Tên bãi xe', 'Ngày sinh'], correct: 0, explanation: 'Tổng tiền thay đổi theo số giờ gửi, nên số giờ là biến đầu vào.' },
  { quizId: 1, id: 2, skill: 'Hàm số', text: 'Đồ thị đi lên từ trái sang phải thường cho thấy đại lượng đang...', options: ['Giảm', 'Tăng', 'Không đổi', 'Bị sai dữ liệu'], correct: 1, explanation: 'Khi x tăng mà y cũng tăng, đồ thị có xu hướng đi lên.' },
  { quizId: 1, id: 3, skill: 'Đạo hàm', text: 'Tốc độ xe 40 km/h cho biết điều gì?', options: ['Xe đi 40 km trong 1 giờ nếu giữ tốc độ', 'Xe nặng 40 kg', 'Xe dùng 40 lít xăng', 'Xe có 40 bánh'], correct: 0, explanation: 'Tốc độ là mức thay đổi quãng đường theo thời gian.' },
  { quizId: 1, id: 4, skill: 'Điện học', text: 'Thiết bị nào thường tiêu thụ công suất lớn hơn?', options: ['Đèn ngủ', 'Máy lạnh', 'Tai nghe', 'Chuột máy tính'], correct: 1, explanation: 'Máy lạnh cần nhiều năng lượng hơn hầu hết thiết bị nhỏ.' },
  { quizId: 1, id: 5, skill: 'Điện học', text: 'Điện trở lớn hơn thường làm dòng điện...', options: ['Dễ đi qua hơn', 'Khó đi qua hơn', 'Biến thành ánh sáng ngay', 'Không liên quan'], correct: 1, explanation: 'Điện trở cản trở dòng điện.' },
  { quizId: 1, id: 6, skill: 'Viết luận', text: 'Một luận điểm tốt nên...', options: ['Mơ hồ', 'Rõ ý và chứng minh được', 'Chỉ có cảm xúc', 'Càng dài càng tốt'], correct: 1, explanation: 'Luận điểm cần rõ phạm vi và có dẫn chứng.' },
  { quizId: 1, id: 7, skill: 'Hàm số', text: 'Ứng dụng nào giống hàm số nhất?', options: ['Nhập km, nhận giá tiền', 'Chọn màu áo', 'Xem tên bạn bè', 'Đổi hình nền'], correct: 0, explanation: 'Một đầu vào tạo ra một kết quả theo quy tắc.' },
  { quizId: 1, id: 8, skill: 'Đạo hàm', text: 'Điểm xe đang tăng tốc mạnh là lúc...', options: ['Tốc độ tăng nhanh', 'Xe đứng yên', 'Xe hết xăng', 'Đường đổi màu'], correct: 0, explanation: 'Tăng tốc là tốc độ đang thay đổi nhanh hơn.' },
  { quizId: 1, id: 9, skill: 'Điện học', text: 'Sạc nóng bất thường có thể liên quan đến...', options: ['Dòng điện/công suất không ổn định', 'Màu dây sạc', 'Tên điện thoại', 'Âm lượng chuông'], correct: 0, explanation: 'Nhiệt thường xuất hiện khi năng lượng hao phí hoặc tải không ổn định.' },
  { quizId: 1, id: 10, skill: 'Viết luận', text: 'Dẫn chứng trong bài nghị luận giúp...', options: ['Làm bài có căn cứ', 'Thay thế luận điểm', 'Bỏ qua kết luận', 'Viết ít hơn'], correct: 0, explanation: 'Dẫn chứng khiến lập luận thuyết phục hơn.' },
  { quizId: 2, id: 1, skill: 'Viết luận', text: 'Câu nào là luận điểm rõ hơn?', options: ['Học online cũng tốt.', 'Học online hiệu quả khi học sinh có mục tiêu và lịch học rõ.', 'Em thích học.', 'Cái này hay.'], correct: 1, explanation: 'Câu này có phạm vi và điều kiện cụ thể.' },
  { quizId: 2, id: 2, skill: 'Viết luận', text: 'Một đoạn 200 chữ nên ưu tiên...', options: ['Một ý chính rõ', 'Nhiều ý rời rạc', 'Không cần dẫn chứng', 'Chỉ kể chuyện'], correct: 0, explanation: 'Đoạn ngắn cần tập trung vào một ý chính.' },
  { quizId: 2, id: 3, skill: 'Viết luận', text: 'Kết đoạn tốt thường...', options: ['Nhắc lại ý và mở rộng nhẹ', 'Đưa thêm 5 ý mới', 'Bỏ trống', 'Chỉ ghi hết'], correct: 0, explanation: 'Kết đoạn nên chốt thông điệp, không mở quá nhiều ý mới.' },
];

const REWARDS = {
  daily: [
    { name: '+80 điểm', type: 'small', icon: '⭐' },
    { name: 'Huy hiệu Chăm chỉ', type: 'small', icon: '🏅' },
    { name: 'Mở khóa 1 gợi ý AI', type: 'medium', icon: '💡' },
  ],
  blindBox: [
    { tier: 'Common', chance: 60, reward: 'Điểm, huy hiệu, theme học tập' },
    { tier: 'Rare', chance: 30, reward: 'Gợi ý AI, lượt bỏ qua, bài giải mẫu' },
    { tier: 'Epic', chance: 9, reward: 'Mảnh ghép phần thưởng lớn' },
    { tier: 'Legendary', chance: 1, reward: 'Vé raffle đặc biệt' },
  ],
  monthly: { name: 'Xe đạp học sinh', supply: 1, fragmentsNeeded: 9, baseChance: 1, cap: 20, ticketPool: 482 },
};

const AI_RESPONSES = {
  default: `Xin chào! Mình là **EduViet AI Tutor**.\n\nMình giải thích bài theo kiểu ngắn, có ví dụ đời sống, rồi gợi ý bài ôn phù hợp với điểm yếu của bạn.`,
  weak: `Tuần này bạn đang yếu nhất ở **Điện học**.\n\nHành động nên làm:\n- Xem lại video "Dòng điện giống dòng nước?"\n- Làm 3 câu luyện tập chậm, không đoán nhanh\n- Mục tiêu tuần sau: tăng từ 61% lên 70%`,
  reward: `Blind box chỉ mở khi bạn hoàn thành roadmap và đạt ít nhất 70% bài kiểm tra tuần.\n\nHệ thống không đổi quà lớn trực tiếp. Mảnh ghép và nỗ lực học tạo vé raffle, giúp công bằng hơn và tránh cày số lượng.`,
};
