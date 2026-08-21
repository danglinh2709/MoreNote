import { FeatureData } from "../featureContent";

export const nhiemVu: FeatureData = {
  title: "Nhiệm vụ",
  heroHeadline: "Từ ý tưởng đến hành động thực tế",
  heroDescription: "Mọi dự án vĩ đại đều bắt đầu từ một ghi chú. Chuyển đổi các dòng chữ tĩnh thành một hệ thống quản lý tác vụ (Task Management) chuyên nghiệp, theo dõi sát sao từng tiến độ.",
  heroImageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-check-double",
  colorClass: "bg-emerald-50 text-emerald-600",
  benefits: [
    { iconClass: "fa-solid fa-table-columns", title: "Chế độ xem Kanban", description: "Kéo thả các công việc qua các cột trạng thái (To-do, Doing, Done) một cách trực quan như Trello." },
    { iconClass: "fa-solid fa-user-plus", title: "Giao việc (Assign)", description: "Chỉ định người chịu trách nhiệm (@nhânviên) cho từng đầu việc nhỏ trong dự án." },
    { iconClass: "fa-solid fa-bell", title: "Nhắc nhở Deadline", description: "Nhận thông báo qua Email, Mobile App khi nhiệm vụ gần đến hạn chót (Sắp tới, Quá hạn)." },
    { iconClass: "fa-solid fa-list-ol", title: "Nhiệm vụ con (Sub-tasks)", description: "Chia nhỏ một tác vụ khổng lồ thành nhiều tác vụ con dễ quản lý hơn." },
    { iconClass: "fa-solid fa-link", title: "Gắn kết với Tài liệu", description: "Mỗi Task có thể đính kèm một hoặc nhiều trang tài liệu Word, PDF để làm rõ yêu cầu." }
  ],
  detailedSections: [
    {
      title: "Quản lý công việc tập trung (My Tasks)",
      description: "Đừng để các công việc nằm rải rác ở hàng chục ghi chú khác nhau. Tính năng 'My Tasks' tự động thu gom mọi tác vụ được giao cho bạn trên toàn bộ hệ thống về một màn hình duy nhất. Sắp xếp theo mức độ ưu tiên hoặc ngày đến hạn để biết chính xác bạn cần làm gì sáng nay.",
      imagePosition: "right",
      iconClass: "fa-solid fa-list-check",
      imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Chế độ xem Timeline (Gantt Chart)",
      description: "Với các dự án phức tạp kéo dài nhiều tháng, chế độ xem Timeline giúp bạn lập kế hoạch trực quan. Nắm bắt được sự phụ thuộc giữa các công việc (Ví dụ: Việc B chỉ bắt đầu khi Việc A kết thúc) và điều chỉnh nguồn lực hợp lý để không trễ hẹn.",
      imagePosition: "left",
      iconClass: "fa-solid fa-chart-gantt",
      imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: 'X2', label: 'Tỷ lệ hoàn thành Task' },
    { value: '0', label: 'Deadline bị lỡ' },
    { value: '1 Bảng', label: 'Kiểm soát mọi thứ' },
    { value: '100%', label: 'Tự động hóa' }
  ],
  bentoBoxes: [
    { title: 'Góc nhìn Kanban', description: 'Kéo thả thẻ nhiệm vụ qua lại giữa các cột To-do, Doing, Done.', iconClass: 'fa-solid fa-bars-staggered', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800' },
    { title: 'Chế độ List', description: 'Nhìn dạng danh sách cổ điển.', iconClass: 'fa-solid fa-list-check', colSpan: 1 },
    { title: 'Góc nhìn Lịch', description: 'Phân bổ thời lượng công việc.', iconClass: 'fa-regular fa-calendar', colSpan: 1 },
    { title: 'Tự động giao việc', description: 'Cài đặt luật (Rule) tự động @mention thành viên khi Task đến hạn.', iconClass: 'fa-solid fa-bolt', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Trước đây công ty tôi phải dùng Notion để viết tài liệu và Asana để giao việc. Bây giờ MoreNote đã hợp nhất cả hai. Năng suất tăng vọt vì nhân viên không phải chuyển đổi giữa các app nữa.",
    author: "Anh Đức",
    role: "CEO Startup 30 nhân sự"
  },
  faq: [
    { question: "Tôi có thể xem lịch sử thay đổi của một Task không?", answer: "Có. Mọi thay đổi về trạng thái, người phụ trách, hoặc bình luận bên trong Task đều được lưu lại chi tiết theo thời gian." },
    { question: "Tôi có thể tạo Task lặp lại hàng ngày không?", answer: "Có, bạn thiết lập Recurrence (Lặp lại) cho Task. Khi bạn hoàn thành Task của hôm nay, hệ thống tự sinh ra Task cho ngày mai." }
  ]
};
