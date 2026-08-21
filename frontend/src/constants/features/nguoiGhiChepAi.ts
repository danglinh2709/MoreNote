import { FeatureData } from "../featureContent";

export const nguoiGhiChepAi: FeatureData = {
  title: "Người ghi chép cuộc họp AI",
  heroHeadline: "Tham gia cuộc họp, để việc ghi chép cho AI",
  heroDescription: "Bạn mệt mỏi vì phải vừa nghe sếp nói vừa cặm cụi gõ máy tính? AI Meeting Notes sẽ tự động tham gia các cuộc gọi Zoom, Teams của bạn, ghi âm, phiên âm và tóm tắt lại toàn bộ nội dung cuộc họp thành biên bản (Meeting Minutes) chuyên nghiệp.",
  heroImageUrl: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-user-tie",
  colorClass: "bg-amber-50 text-amber-600",
  benefits: [
    { iconClass: "fa-solid fa-robot", title: "Tham gia tự động", description: "Kết nối với Lịch, bot AI sẽ tự động xin vào phòng họp Zoom/Meet đúng giờ mà bạn không cần thao tác." },
    { iconClass: "fa-solid fa-list-check", title: "Tự động trích xuất Task", description: "AI nhận diện các câu mang tính giao việc (Ví dụ: 'Tuần sau anh A làm báo cáo nhé') và tự động tạo thành bảng To-do List." },
    { iconClass: "fa-solid fa-compress", title: "Tóm tắt siêu tốc", description: "Cuộc gọi 2 tiếng được thu gọn thành một bản tóm tắt 3 đoạn văn chỉ ra các quyết định quan trọng nhất (Key Decisions)." },
    { iconClass: "fa-solid fa-language", title: "Dịch trực tiếp", description: "Họp với đối tác nước ngoài? AI sẽ dịch song song biên bản họp sang tiếng Việt ngay lúc cuộc họp kết thúc." },
    { iconClass: "fa-solid fa-share-nodes", title: "Tự động gửi Email", description: "Cài đặt tự động gửi biên bản họp đến tất cả những người tham gia (Attendees) ngay khi cuộc họp kết thúc 5 phút." }
  ],
  detailedSections: [
    {
      title: "Không bao giờ bỏ sót chi tiết quan trọng",
      description: "Con người có thể mất tập trung, nhưng máy móc thì không. AI ghi lại mọi lời nói, xác định chính xác ai nói câu nào. Kể cả khi bạn vắng mặt trong cuộc họp, bạn chỉ cần đọc bản tóm tắt 5 phút là nắm được toàn bộ nội dung mà cả team đã thảo luận trong 2 tiếng.",
      imagePosition: "right",
      iconClass: "fa-solid fa-brain",
      imageUrl: "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Tìm kiếm thông tin trong video (Video Search)",
      description: "Bạn nhớ mang máng Giám đốc có nhắc đến 'Ngân sách Quý 3' nhưng không nhớ phút thứ mấy? Chỉ cần gõ từ khóa vào thanh tìm kiếm, hệ thống sẽ đưa bạn đến đúng giây thứ 45:20 của đoạn video ghi hình kèm theo dòng text tương ứng.",
      imagePosition: "left",
      iconClass: "fa-solid fa-video",
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
    }
  ],
  howItWorks: [
    { step: '01', title: 'Bot tự động tham gia', description: 'MoreNote Bot xin vào phòng họp Zoom đúng theo lịch Google Calendar.', iconClass: 'fa-solid fa-robot' },
    { step: '02', title: 'Ghi âm & Lắng nghe', description: 'Nhận diện giọng nói của từng người phát biểu khác nhau.', iconClass: 'fa-solid fa-ear-listen' },
    { step: '03', title: 'Xuất Meeting Minutes', description: 'Gửi bản tóm tắt và danh sách công việc ngay khi cuộc họp kết thúc.', iconClass: 'fa-solid fa-envelope-open-text' }
  ],
  useCases: [
    { title: 'Team Sale', description: 'Ghi lại yêu cầu khách hàng, trích xuất CRM tự động.', iconClass: 'fa-solid fa-handshake' },
    { title: 'Team Product', description: 'Phỏng vấn người dùng, ghi chép insight chi tiết.', iconClass: 'fa-solid fa-lightbulb' },
    { title: 'Nhân sự (HR)', description: 'Lưu trữ nội dung các buổi phỏng vấn ứng viên.', iconClass: 'fa-solid fa-users' },
    { title: 'CEO / Quản lý', description: 'Tiết kiệm thời gian tự ghi chép trong các cuộc họp kéo dài.', iconClass: 'fa-solid fa-briefcase' }
  ],
  testimonial: {
    quote: "Từ ngày có AI ghi chép cuộc họp, thư ký của tôi không còn phải thức đêm để gõ lại băng ghi âm nữa. Các cuộc họp trở nên chất lượng hơn vì mọi người đều tập trung 100% vào việc đưa ra ý tưởng thay vì cắm mặt vào sổ.",
    author: "CEO Lê Hoàng",
    role: "Công ty Đầu tư Tài chính"
  },
  faq: [
    { question: "Bot AI có gây chú ý trong cuộc họp không?", answer: "Bot sẽ xuất hiện dưới dạng một người dùng bình thường với tên 'MoreNote AI Notetaker'. Bạn hoàn toàn có thể đổi tên bot hoặc kick nó ra khỏi phòng nếu cuộc họp có tính bảo mật cao." },
    { question: "Dữ liệu cuộc họp có an toàn không?", answer: "Có. Chúng tôi tuân thủ tiêu chuẩn bảo mật SOC2. Bản ghi âm và video sẽ bị xóa vĩnh viễn khỏi máy chủ trung gian ngay khi quá trình trích xuất văn bản hoàn tất và lưu về tài khoản của bạn." }
  ]
};
