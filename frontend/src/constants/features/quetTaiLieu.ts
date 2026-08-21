import { FeatureData } from "../featureContent";

export const quetTaiLieu: FeatureData = {
  title: "Quét tài liệu",
  heroHeadline: "Biến điện thoại thành máy quét di động",
  heroDescription: "Số hóa giấy tờ, hóa đơn, danh thiếp và bảng trắng ngay lập tức. Sử dụng camera trên ứng dụng di động MoreNote, mọi tài liệu vật lý của bạn sẽ biến thành văn bản số hoàn hảo.",
  heroImageUrl: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-expand",
  colorClass: "bg-cyan-50 text-cyan-600",
  benefits: [
    { iconClass: "fa-solid fa-crop", title: "Tự động căn chỉnh", description: "AI tự động nhận diện mép giấy, cắt xén, loại bỏ góc nghiêng (phối cảnh) và loại bỏ bóng đổ." },
    { iconClass: "fa-solid fa-font", title: "Nhận dạng chữ viết (OCR)", description: "Chuyển đổi hình ảnh quét thành đoạn văn bản số (Text) có thể sao chép, chỉnh sửa và tìm kiếm được." },
    { iconClass: "fa-solid fa-address-card", title: "Quét danh thiếp", description: "Chụp danh thiếp của đối tác, AI tự động trích xuất Tên, Email, SĐT và lưu thẳng vào danh bạ." },
    { iconClass: "fa-solid fa-chalkboard", title: "Chế độ Bảng trắng", description: "Tối ưu hóa độ tương phản để làm nổi bật nét bút lông trên bảng trắng, xóa bỏ nền lóa." },
    { iconClass: "fa-solid fa-file-pdf", title: "Xuất file PDF nhiều trang", description: "Chụp liên tiếp nhiều mặt giấy và gộp chúng lại thành một file PDF hoàn chỉnh, dung lượng nhỏ." }
  ],
  detailedSections: [
    {
      title: "Nhận diện chữ viết tay siêu việt",
      description: "Không chỉ nhận diện chữ in (trên sách báo), công nghệ học máy của chúng tôi có khả năng đọc hiểu chữ viết tay trên sổ tay truyền thống, ghi chú trên giấy nhớ (Sticky notes) và chuyển đổi thành văn bản kỹ thuật số với độ chính xác cao đối với tiếng Anh và tiếng Việt.",
      imagePosition: "left",
      iconClass: "fa-solid fa-pen-fancy",
      imageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Số hóa toàn diện",
      description: "Hãy chấm dứt cảnh lục lọi đống hóa đơn giấy mỗi dịp khai thuế. Chụp ảnh biên lai, lưu vào một thư mục 'Thuế 2024'. Cuối năm, bạn có thể xuất toàn bộ ra file PDF và gửi cho Kế toán chỉ với một nút bấm. Văn phòng không giấy tờ bắt đầu từ đây.",
      imagePosition: "right",
      iconClass: "fa-solid fa-receipt",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    }
  ],
  bentoBoxes: [
    { title: 'Quét bằng Camera điện thoại', description: 'Biến smartphone thành máy scan chuyên nghiệp.', iconClass: 'fa-solid fa-mobile-screen', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800' },
    { title: 'Cắt góc tự động', description: 'AI nhận diện viền giấy.', iconClass: 'fa-solid fa-crop', colSpan: 1 },
    { title: 'Tự động làm phẳng', description: 'Xóa bóng đổ và nếp nhăn.', iconClass: 'fa-solid fa-wand-magic-sparkles', colSpan: 1 },
    { title: 'Nhận diện chữ (OCR)', description: 'Trích xuất văn bản từ hình ảnh scan ra file Word ngay lập tức.', iconClass: 'fa-solid fa-file-word', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Công việc sale của tôi yêu cầu gặp gỡ rất nhiều đối tác. Tính năng quét danh thiếp của MoreNote rất thông minh, nó tự động bóc tách số điện thoại và địa chỉ email chính xác đến 100%.",
    author: "Thanh Bình",
    role: "Sales Executive"
  },
  faq: [
    { question: "Tính năng quét tài liệu có cần kết nối Internet không?", answer: "Quá trình chụp ảnh, căn chỉnh viền và tối ưu độ sáng hoạt động 100% Offline trên điện thoại. Tuy nhiên, để xử lý trích xuất văn bản (OCR), bạn cần có kết nối mạng." },
    { question: "Chữ tôi viết rất xấu, máy có nhận diện được không?", answer: "Hệ thống AI OCR được huấn luyện trên hàng triệu mẫu chữ viết tay khác nhau. Nếu chữ viết không quá rối rắm và con người có thể đọc được, máy cũng có thể." },
    { question: "App có khả năng tự động xóa bóng bàn tay che lên giấy không?", answer: "Có. Bộ lọc Shadow Removal sẽ tự động phát hiện và xóa vùng tối do bóng của điện thoại hoặc bàn tay in lên tờ giấy." }
  ]
};
