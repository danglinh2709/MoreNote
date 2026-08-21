import { FeatureData } from "../featureContent";

export const webClipper: FeatureData = {
  title: "Web Clipper",
  heroHeadline: "Lưu trữ toàn bộ Internet vào sổ tay của bạn",
  heroDescription: "Bạn tình cờ đọc được một bài báo hay hoặc một công thức nấu ăn tuyệt vời? Đừng để nó trôi mất. Extension Web Clipper trên trình duyệt giúp bạn cắt và lưu giữ bất kỳ trang web nào chỉ với 1 click chuột.",
  heroImageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-scissors",
  colorClass: "bg-teal-50 text-teal-600",
  benefits: [
    { iconClass: "fa-solid fa-newspaper", title: "Chế độ đọc báo (Article Mode)", description: "Tự động loại bỏ quảng cáo, thanh menu, chỉ lưu lại văn bản thuần túy và hình ảnh chính của bài báo." },
    { iconClass: "fa-solid fa-camera", title: "Chụp ảnh màn hình toàn trang", description: "Lưu lại giao diện thiết kế bằng cách chụp toàn bộ trang web (Full page) hoặc chọn một khu vực tùy ý." },
    { iconClass: "fa-solid fa-tags", title: "Gắn thẻ tự động", description: "Phân loại nhanh nội dung được lưu bằng cách gõ tên thẻ (Tags) và chọn thư mục đích ngay trên popup của Extension." },
    { iconClass: "fa-solid fa-highlighter", title: "Highlight ngay trên web", description: "Bôi vàng các câu văn quan trọng khi đang đọc web, chỉ những câu đó sẽ được lưu vào MoreNote." },
    { iconClass: "fa-brands fa-youtube", title: "Lưu video Youtube", description: "Click vào nút Clipper khi đang xem Youtube, hệ thống sẽ lưu video cùng với ảnh bìa và đoạn mô tả gốc." }
  ],
  detailedSections: [
    {
      title: "Thu thập kiến thức không giới hạn",
      description: "Mỗi ngày chúng ta tiếp xúc với hàng ngàn thông tin, nhưng lại quên đi 90% số đó. Web Clipper chính là chiếc lưới lọc hoàn hảo, giúp bạn lưu trữ những bài viết chuyên sâu (Long-form), những dòng code mẫu trên StackOverflow hay những món đồ nội thất đẹp trên Pinterest về một kho lưu trữ duy nhất mang tính cá nhân.",
      imagePosition: "right",
      iconClass: "fa-solid fa-magnet",
      imageUrl: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Chuyển đổi hoàn hảo sang định dạng Block",
      description: "Không giống như việc lưu Bookmark (chỉ có link), Web Clipper sẽ bóc tách mã nguồn HTML của trang web và chuyển đổi hoàn toàn sang định dạng Blocks của MoreNote (Tiêu đề, ảnh, danh sách...). Nhờ đó, bạn có thể chỉnh sửa bài viết, xóa bớt những đoạn không cần thiết ngay bên trong ứng dụng.",
      imagePosition: "left",
      iconClass: "fa-solid fa-code",
      imageUrl: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800"
    }
  ],
  integrations: [
    { name: 'Chrome', iconClass: 'fa-brands fa-chrome' },
    { name: 'Edge', iconClass: 'fa-brands fa-edge' },
    { name: 'Firefox', iconClass: 'fa-brands fa-firefox' },
    { name: 'Safari', iconClass: 'fa-brands fa-safari' }
  ],
  howItWorks: [
    { step: '01', title: 'Cài đặt Extension', description: 'Thêm MoreNote Clipper vào trình duyệt yêu thích của bạn.', iconClass: 'fa-solid fa-puzzle-piece' },
    { step: '02', title: 'Khám phá Web', description: 'Đọc một bài báo hay hoặc tìm thấy một công thức nấu ăn tuyệt vời.', iconClass: 'fa-solid fa-globe' },
    { step: '03', title: 'Click để lưu', description: 'Lưu lại toàn bộ bài báo thành định dạng đọc được ngay trong MoreNote.', iconClass: 'fa-solid fa-bookmark' }
  ],
  testimonial: {
    quote: "Nhờ Web Clipper, tôi đã xây dựng được một thư viện kiến thức đồ sộ cho riêng mình. Tôi đặc biệt thích tính năng tự động lọc quảng cáo, đọc lại các bài báo lưu trong MoreNote sạch sẽ và tập trung hơn rất nhiều.",
    author: "Thu Hà",
    role: "Sinh viên Đại học"
  },
  faq: [
    { question: "Web Clipper hỗ trợ trình duyệt nào?", answer: "Tiện ích mở rộng của chúng tôi hỗ trợ Google Chrome, Safari, Firefox, Edge và Brave." },
    { question: "Khi lưu trang web, ảnh có bị mất nếu web gốc bị xóa không?", answer: "Không. Khi lưu ở chế độ Article, hệ thống tự động tải (download) toàn bộ hình ảnh về máy chủ của MoreNote, đảm bảo tài liệu của bạn tồn tại vĩnh viễn dù bài viết gốc bị xóa." },
    { question: "Có dùng được trên điện thoại không?", answer: "Có. Trên iOS và Android, bạn chỉ cần bấm nút 'Chia sẻ' (Share) trên trình duyệt Safari/Chrome, sau đó chọn MoreNote để lưu bài viết trực tiếp." }
  ]
};
