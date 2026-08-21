import { FeatureData } from "../featureContent";

export const cacDoi: FeatureData = {
  title: "Các đội",
  heroHeadline: "Cùng nhau làm việc, kiến tạo tương lai",
  heroDescription: "Xóa bỏ rào cản phòng ban. Xây dựng một nguồn tri thức duy nhất (Single Source of Truth) cho toàn bộ doanh nghiệp của bạn. Tăng cường khả năng phối hợp giữa các thành viên ở mọi múi giờ.",
  heroImageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-people-group",
  colorClass: "bg-orange-50 text-orange-600",
  benefits: [
    { iconClass: "fa-solid fa-house-user", title: "Teamspaces", description: "Tạo không gian làm việc riêng cho từng phòng ban (Marketing, Sales, Dev) với quyền truy cập độc lập." },
    { iconClass: "fa-solid fa-comments", title: "Bình luận & Thảo luận", description: "Trao đổi ý kiến trực tiếp trên từng đoạn văn bản, mention đồng nghiệp dễ dàng." },
    { iconClass: "fa-solid fa-shield-halved", title: "Bảo mật & Quyền hạn", description: "Phân quyền cực kỳ chi tiết (Viewer, Commenter, Editor, Admin) cho từng cấp bậc nhân sự." },
    { iconClass: "fa-solid fa-eye", title: "Chế độ xem chỉ đọc", description: "Xuất bản các quy chế, nội quy công ty dưới dạng Read-only để mọi người tham khảo." },
    { iconClass: "fa-solid fa-address-book", title: "Danh bạ thành viên", description: "Quản lý danh sách thành viên, chức vụ và phòng ban trong một bảng điều khiển tập trung." }
  ],
  detailedSections: [
    {
      title: "Tạo không gian số chung (Company Wiki)",
      description: "Xóa tan nỗi lo 'File báo cáo quý trước ai đang giữ?'. Tạo một Wiki nội bộ cực mạnh, nơi mọi tài liệu, quy trình (SOP) và văn hóa công ty được lưu trữ ngăn nắp, giúp nhân sự mới (onboarding) làm quen công việc nhanh chóng mà không cần người kèm cặp.",
      imagePosition: "right",
      iconClass: "fa-solid fa-folder-open",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Đồng bộ hóa nhịp độ công việc",
      description: "Với không gian làm việc chung, các phòng ban sẽ không còn hoạt động biệt lập (Silo). Khi đội Marketing lập kế hoạch ra mắt sản phẩm mới, đội Sales và Customer Service có thể theo dõi và đóng góp ý kiến ngay trên chính bản kế hoạch đó.",
      imagePosition: "left",
      iconClass: "fa-solid fa-handshake-angle",
      imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Quản lý quyền truy cập cấp doanh nghiệp",
      description: "SSO (Single Sign-On) tích hợp với Google Workspace và Microsoft Entra ID. Quản trị viên (Admin) có thể cấp quyền truy cập hoặc thu hồi quyền của nhân viên ngay lập tức khi họ rời công ty, đảm bảo an toàn tuyệt đối cho tài sản trí tuệ của doanh nghiệp.",
      imagePosition: "right",
      iconClass: "fa-solid fa-key",
      imageUrl: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800"
    }
  ],
  integrations: [
    { name: "Slack", iconClass: "fa-brands fa-slack" },
    { name: "Teams", iconClass: "fa-brands fa-microsoft" },
    { name: "Zoom", iconClass: "fa-solid fa-video" },
    { name: "Google Drive", iconClass: "fa-brands fa-google-drive" },
    { name: "Github", iconClass: "fa-brands fa-github" },
    { name: "Jira", iconClass: "fa-brands fa-jira" }
  ],
  useCases: [
    { title: "Đội ngũ Marketing", description: "Quản lý lịch lên bài, kịch bản video, và brainstorm ý tưởng chiến dịch cùng nhau theo thời gian thực.", iconClass: "fa-solid fa-bullhorn" },
    { title: "Phòng Kinh doanh", description: "Chia sẻ tài liệu báo giá, theo dõi tiến độ chốt sale và thông tin khách hàng tập trung.", iconClass: "fa-solid fa-chart-line" },
    { title: "Đội ngũ Lập trình", description: "Viết tài liệu kỹ thuật (Wiki), gắn thẻ PR, và theo dõi log lỗi trực tiếp từ Github.", iconClass: "fa-solid fa-code" },
    { title: "Ban Lãnh đạo", description: "Tạo bảng điều khiển (Dashboard) theo dõi OKRs và báo cáo tự động từ các phòng ban.", iconClass: "fa-solid fa-briefcase" }
  ],
  testimonial: {
    quote: "Kể từ khi sử dụng MoreNote cho toàn bộ công ty, số lượng email nội bộ đã giảm 80%. Mọi người chỉ cần vào Teamspace là biết chính xác dự án đang ở giai đoạn nào.",
    author: "CEO, Startup công nghệ 50 người",
    role: "Khách hàng doanh nghiệp"
  },
  faq: [
    { question: "Teamspace là gì?", answer: "Teamspace là các không gian con bên trong Workspace chính. Ví dụ bạn có Workspace 'Công ty ABC', bên trong sẽ có các Teamspace 'Phòng Kế toán', 'Phòng Marketing'." },
    { question: "Tôi có thể chia sẻ tài liệu ra bên ngoài công ty không?", answer: "Có. Quản trị viên có thể cấu hình cho phép nhân viên tạo link chia sẻ công khai (Public link) hoặc chia sẻ có mật khẩu cho đối tác/khách hàng." },
    { question: "Số lượng thành viên tối đa trong một Workspace là bao nhiêu?", answer: "Gói Enterprise của chúng tôi hỗ trợ quản lý lên tới 10,000 thành viên trong cùng một hệ thống mà không làm suy giảm hiệu năng." }
  ]
};
