import { FeatureData } from "../featureContent";

export const lich: FeatureData = {
  title: "Lịch",
  heroHeadline: "Quản lý thời gian và tài liệu trên cùng một màn hình",
  heroDescription: "Sự kết hợp hoàn hảo giữa Calendar và Note-taking. Liên kết trực tiếp ghi chú chuẩn bị họp với sự kiện thời gian thực, giúp bạn luôn chủ động trong mọi lịch trình, không bao giờ bỏ sót cuộc hẹn nào.",
  heroImageUrl: "https://images.unsplash.com/photo-1506784926709-22f1ec395907?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-regular fa-calendar",
  colorClass: "bg-red-50 text-red-600",
  benefits: [
    { iconClass: "fa-solid fa-calendar-day", title: "Chế độ xem linh hoạt", description: "Hiển thị lịch theo Ngày, Tuần, Tháng hoặc danh sách sự kiện (Timeline) tùy thói quen của bạn." },
    { iconClass: "fa-solid fa-link", title: "Đính kèm ghi chú vào sự kiện", description: "Tạo sự kiện 'Họp Marketing' và đính kèm trang tài liệu 'Kế hoạch Q3' ngay bên trong đó." },
    { iconClass: "fa-solid fa-rotate", title: "Đồng bộ 2 chiều", description: "Kéo và đẩy dữ liệu liên tục với Google Calendar, Outlook Calendar và Apple Calendar." },
    { iconClass: "fa-solid fa-video", title: "Tích hợp họp trực tuyến", description: "Tạo link Zoom hoặc Google Meet tự động ngay khi tạo sự kiện trên lịch MoreNote." },
    { iconClass: "fa-solid fa-earth-americas", title: "Quản lý múi giờ", description: "Hiển thị song song nhiều múi giờ khác nhau, hoàn hảo cho các đội nhóm làm việc toàn cầu." }
  ],
  detailedSections: [
    {
      title: "Tạm biệt nỗi lo quên tài liệu trước giờ G",
      description: "Bạn có một cuộc họp quan trọng lúc 3 giờ chiều? Thông thường bạn phải mở Lịch để xem giờ, rồi vào Email/Drive để tìm lại file báo cáo. Giờ đây, chỉ cần click vào sự kiện trên Lịch MoreNote, toàn bộ ghi chú (Meeting minutes, báo cáo PDF, danh sách công việc) đều hiện ra ngay trong một màn hình duy nhất.",
      imagePosition: "right",
      iconClass: "fa-solid fa-file-invoice",
      imageUrl: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Daily Journal - Nhật ký hàng ngày",
      description: "Biến cuốn lịch khô khan thành nhật ký cá nhân đầy cảm hứng. Chế độ Daily Note sẽ tự động tạo một trang trắng mỗi ngày mới, gắn sẵn ngày tháng. Rất hoàn hảo để bạn thực hành Morning Pages (Viết tự do buổi sáng), ghi chép nhanh suy nghĩ, hay theo dõi thói quen (Habit Tracker).",
      imagePosition: "left",
      iconClass: "fa-solid fa-book-journal-whills",
      imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Kéo thả để dời lịch (Drag & Drop)",
      description: "Cuộc họp bị hoãn sang tuần sau? Bạn không cần phải mở sự kiện ra để sửa ngày. Chỉ cần kéo khối sự kiện đó và thả vào ô ngày mới trên lịch. Mọi thông báo dời lịch sẽ tự động được gửi đến các thành viên tham gia.",
      imagePosition: "right",
      iconClass: "fa-solid fa-hand-pointer",
      imageUrl: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: '365', label: 'Ngày hiển thị' },
    { value: '24/7', label: 'Đồng bộ hóa' },
    { value: '1-Click', label: 'Chuyển sang Google Calendar' },
    { value: '0', label: 'Cuộc họp bị bỏ lỡ' }
  ],
  howItWorks: [
    { step: '01', title: 'Thêm sự kiện', description: 'Gõ \'Họp lúc 9h sáng mai\', hệ thống tự động nhận diện thời gian.', iconClass: 'fa-solid fa-keyboard' },
    { step: '02', title: 'Liên kết tài liệu', description: 'Đính kèm ghi chú, tài liệu cần thiết ngay vào lịch họp.', iconClass: 'fa-solid fa-link' },
    { step: '03', title: 'Nhận thông báo', description: 'Nhận nhắc nhở qua Email và Push notification trước 15 phút.', iconClass: 'fa-solid fa-bell' }
  ],
  integrations: [
    { name: 'Google Calendar', iconClass: 'fa-brands fa-google' },
    { name: 'Outlook', iconClass: 'fa-brands fa-microsoft' },
    { name: 'Zoom', iconClass: 'fa-solid fa-video' }
  ],
  testimonial: {
    quote: "Khả năng đồng bộ 2 chiều với Google Calendar của MoreNote không có độ trễ. Tôi tạo sự kiện trên điện thoại (dùng Google), 1 giây sau nó đã hiện trên máy tính (dùng MoreNote). Rất đáng tin cậy.",
    author: "Phương Trinh",
    role: "Trợ lý Giám đốc"
  },
  faq: [
    { question: "Lịch MoreNote có nhắc nhở tôi trước khi sự kiện diễn ra không?", answer: "Có, bạn có thể thiết lập thông báo đẩy (Push notification) hoặc Email nhắc nhở trước 5 phút, 15 phút hoặc 1 ngày." },
    { question: "Tôi có thể chia sẻ Lịch của mình cho người khác xem không?", answer: "Bạn có thể cấp quyền Xem (View-only) thời gian rảnh của mình cho đồng nghiệp để họ dễ dàng đặt lịch họp với bạn mà không bị trùng." }
  ]
};
