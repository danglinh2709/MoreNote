import { FeatureData } from "../featureContent";

export const suHopTac: FeatureData = {
  title: "Sự hợp tác",
  heroHeadline: "Làm việc cùng nhau, không giới hạn khoảng cách",
  heroDescription: "Biến các tài liệu tĩnh thành không gian làm việc sống động. MoreNote cho phép hàng chục người cùng lúc chỉnh sửa, thảo luận và ra quyết định trên cùng một trang tài liệu theo thời gian thực (real-time).",
  heroImageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-handshake",
  colorClass: "bg-indigo-50 text-indigo-600",
  benefits: [
    { iconClass: "fa-solid fa-user-group", title: "Đồng chỉnh sửa (Co-edit)", description: "Nhiều người truy cập và chỉnh sửa ghi chú đồng thời. Con trỏ chuột của mỗi người có một màu riêng biệt." },
    { iconClass: "fa-solid fa-clock-rotate-left", title: "Lịch sử phiên bản", description: "Xem lại ai đã thay đổi gì, vào lúc nào. Khôi phục lại phiên bản cũ hoặc so sánh các thay đổi (Diff view)." },
    { iconClass: "fa-solid fa-share-nodes", title: "Chia sẻ liên kết", description: "Xuất bản ghi chú thành một trang web công khai chỉ bằng một click mà không cần kỹ năng lập trình." },
    { iconClass: "fa-solid fa-at", title: "Đề cập (@mention)", description: "Gắn thẻ đồng nghiệp vào các đoạn văn bản để gửi thông báo trực tiếp cho họ." },
    { iconClass: "fa-solid fa-lock", title: "Khóa khối (Block Locking)", description: "Bảo vệ các phần quan trọng của tài liệu (như bảng biểu, hợp đồng) để không ai có thể sửa đổi." }
  ],
  detailedSections: [
    {
      title: "Tương tác mượt mà như đang ngồi cạnh nhau",
      description: "Theo dõi con trỏ chuột của đồng nghiệp di chuyển trên màn hình theo thời gian thực (như Google Docs). Thuật toán đồng bộ hóa Operational Transformation (OT) của chúng tôi đảm bảo bạn không bao giờ vô tình ghi đè lên nội dung của người khác, ngay cả khi có 50 người cùng chỉnh sửa một bảng tính.",
      imagePosition: "right",
      iconClass: "fa-solid fa-people-arrows",
      imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Thảo luận tập trung, không trôi tin nhắn",
      description: "Quên đi việc copy-paste nội dung qua Zalo hay Slack để bàn luận. Bạn có thể bôi đen một câu văn bất kỳ, @mention đồng nghiệp và để lại bình luận (Comment) ngay tại chỗ. Mọi luồng thảo luận được gắn chặt với bối cảnh, giúp đưa ra quyết định nhanh chóng và có thể Resolve (đánh dấu giải quyết) khi xong việc.",
      imagePosition: "left",
      iconClass: "fa-solid fa-comments",
      imageUrl: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Lời mời khách (Guest Access)",
      description: "Bạn cần làm việc với khách hàng hoặc đối tác bên ngoài? Chỉ cần gửi email mời họ tham gia với tư cách Guest. Họ chỉ nhìn thấy chính xác tài liệu mà bạn cho phép, mà không tốn thêm chi phí mua tài khoản mới.",
      imagePosition: "right",
      iconClass: "fa-solid fa-envelope-open-text",
      imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
    }
  ],
  integrations: [
    { name: 'Slack', iconClass: 'fa-brands fa-slack' },
    { name: 'Figma', iconClass: 'fa-brands fa-figma' },
    { name: 'Trello', iconClass: 'fa-brands fa-trello' },
    { name: 'Google Drive', iconClass: 'fa-brands fa-google-drive' }
  ],
  howItWorks: [
    { step: '01', title: 'Tạo Workspace', description: 'Mời các thành viên trong đội vào không gian làm việc chung.', iconClass: 'fa-solid fa-plus' },
    { step: '02', title: 'Cùng nhau chỉnh sửa', description: 'Thấy con trỏ chuột của đồng nghiệp di chuyển trực tiếp trên trang.', iconClass: 'fa-solid fa-mouse-pointer' },
    { step: '03', title: 'Để lại bình luận', description: 'Gắn thẻ @name để yêu cầu phản hồi từ một người cụ thể.', iconClass: 'fa-solid fa-comment-dots' }
  ],
  testimonial: {
    quote: "Tính năng cộng tác thời gian thực của MoreNote đã xóa bỏ hoàn toàn rào cản địa lý cho đội ngũ 30 người của chúng tôi trải dài từ Bắc chí Nam. Tốc độ đồng bộ nhanh đến kinh ngạc.",
    author: "Hoàng Minh",
    role: "Project Manager tại Media Agency"
  },
  faq: [
    { question: "Người được chia sẻ tài liệu có cần phải có tài khoản MoreNote không?", answer: "Không. Bạn có thể gửi một đường link 'Public View', bất kỳ ai có link đều có thể đọc tài liệu trên trình duyệt mà không cần đăng nhập." },
    { question: "Làm sao để biết ai đã sửa đoạn văn bản nào?", answer: "MoreNote tự động lưu lại lịch sử thay đổi (Version History) từng phút. Bạn có thể xem chi tiết từng người dùng, màu sắc hiển thị khác nhau cho những phần họ đã thêm hoặc xóa." },
    { question: "Có giới hạn số người cùng chỉnh sửa một tài liệu không?", answer: "Hệ thống hỗ trợ lên tới 100 người cùng lúc chỉnh sửa trên một trang văn bản mà vẫn giữ được độ mượt mà." }
  ]
};
