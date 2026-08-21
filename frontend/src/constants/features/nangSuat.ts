import { FeatureData } from "../featureContent";

export const nangSuat: FeatureData = {
  title: "Năng suất",
  heroHeadline: "X2 hiệu suất làm việc mỗi ngày",
  heroDescription: "Đừng để công việc dồn nén làm bạn kiệt sức. Tối ưu hóa quy trình làm việc, loại bỏ những thao tác thừa và tập trung toàn lực vào những điều thực sự quan trọng với hệ sinh thái công cụ năng suất của MoreNote.",
  heroImageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-rocket",
  colorClass: "bg-orange-50 text-orange-600",
  benefits: [
    { iconClass: "fa-solid fa-list-check", title: "Quản lý To-do List", description: "Lên danh sách việc cần làm, đánh dấu hoàn thành và theo dõi tiến độ một cách gọn gàng." },
    { iconClass: "fa-solid fa-clock", title: "Pomodoro Timer", description: "Tích hợp đồng hồ Pomodoro ngay trên thanh menu giúp bạn làm việc tập trung sâu (Deep Work)." },
    { iconClass: "fa-solid fa-chart-line", title: "Báo cáo thống kê", description: "Biểu đồ trực quan cho thấy bạn đã sử dụng thời gian hiệu quả ra sao trong tuần qua." },
    { iconClass: "fa-solid fa-calendar-check", title: "Lên lịch định kỳ", description: "Thiết lập các nhiệm vụ lặp lại (hàng ngày, hàng tuần) để hình thành thói quen tốt." },
    { iconClass: "fa-solid fa-bolt", title: "Phím tắt thông minh", description: "Hỗ trợ hàng chục phím tắt toàn cục giúp bạn thao tác nhanh mà không cần dùng chuột." }
  ],
  detailedSections: [
    {
      title: "Tự động hóa những việc nhàm chán",
      description: "Thiết lập các quy tắc tự động (Automations) để MoreNote làm thay bạn những công việc lặp đi lặp lại. Tự động chuyển ghi chú vào thư mục Archive khi hoàn thành, hoặc tự động nhắc nhở những việc quá hạn vào cuối ngày. Tiết kiệm hàng giờ đồng hồ mỗi tuần.",
      imagePosition: "right",
      iconClass: "fa-solid fa-robot",
      imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Bảng điều khiển cá nhân (Dashboard)",
      description: "Tạo một không gian trung tâm chứa mọi thứ bạn cần cho một ngày làm việc: Lịch trình, việc cần làm hôm nay, tài liệu đang xem dở. Mọi thông tin được thiết kế dạng thẻ (Widget) trực quan, giúp bạn nắm bắt tổng quan chỉ trong 5 giây khởi động ứng dụng.",
      imagePosition: "left",
      iconClass: "fa-solid fa-table-columns",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Chế độ tập trung cao độ (Focus Mode)",
      description: "Khi bật Focus Mode, toàn bộ giao diện (Sidebar, Header, thanh công cụ) sẽ tự động ẩn đi. Bạn chỉ còn lại một trang giấy trắng tĩnh lặng để dồn toàn bộ trí não vào dòng suy nghĩ. Hỗ trợ nhạc nền White Noise (tiếng mưa, tiếng sóng biển) giúp tăng cường sự tập trung.",
      imagePosition: "right",
      iconClass: "fa-solid fa-eye",
      imageUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: '50+', label: 'Giờ tiết kiệm mỗi tháng' },
    { value: '100%', label: 'Tập trung công việc' },
    { value: '3x', label: 'Tốc độ hoàn thành' },
    { value: '0', label: 'Sự phân tâm' }
  ],
  useCases: [
    { title: 'Freelancer', description: 'Theo dõi nhiều dự án cùng lúc mà không bị trễ deadline.', iconClass: 'fa-solid fa-laptop-house' },
    { title: 'Nhà sáng tạo nội dung', description: 'Lưu trữ ý tưởng và triển khai thành kịch bản hoàn chỉnh.', iconClass: 'fa-solid fa-video' },
    { title: 'Quản lý cấp trung', description: 'Giao việc và giám sát tiến độ của nhân sự cấp dưới dễ dàng.', iconClass: 'fa-solid fa-user-tie' },
    { title: 'Sinh viên Đại học', description: 'Quản lý lịch học, bài tập nhóm và tài liệu nghiên cứu.', iconClass: 'fa-solid fa-graduation-cap' }
  ],
  testimonial: {
    quote: "Nhờ có Pomodoro Timer tích hợp sẵn trong MoreNote, tôi không còn bị phân tâm bởi mạng xã hội nữa. Tôi có thể làm xong khối lượng công việc của cả ngày chỉ trong 4 tiếng buổi sáng.",
    author: "Lê Minh Tuấn",
    role: "Freelance Designer"
  },
  faq: [
    { question: "Pomodoro Timer hoạt động thế nào?", answer: "Đồng hồ sẽ đếm ngược 25 phút để bạn tập trung làm việc, sau đó nghỉ 5 phút. Sau 4 chu kỳ như vậy, bạn sẽ có một đợt nghỉ dài 15-30 phút." },
    { question: "Tôi có thể xem lại lịch sử các công việc đã hoàn thành không?", answer: "Có. Tất cả các Task đã đánh dấu tick (Hoàn thành) sẽ được lưu vào kho lưu trữ (Archive). Bạn có thể xem lại hoặc tìm kiếm bất kỳ lúc nào." },
    { question: "Làm thế nào để tạo quy tắc tự động hóa?", answer: "Mở menu 'Automations' ở góc phải màn hình, chọn điều kiện 'Nếu [Hành động A] xảy ra' thì 'Thực hiện [Hành động B]'. Giao diện hoàn toàn không cần viết code (No-code)." }
  ]
};
