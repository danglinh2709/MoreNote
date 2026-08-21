import { FeatureData } from "../featureContent";

export const chuyenDoiPdf: FeatureData = {
  title: "Trình chuyển đổi PDF",
  heroHeadline: "Phá vỡ giới hạn định dạng tài liệu",
  heroDescription: "Bạn có một file PDF chứa đầy số liệu nhưng không thể tính toán? Trình chuyển đổi siêu tốc giúp bạn biến PDF thành Word, Excel, PowerPoint và ngược lại mà không làm xô lệch bố cục bảng biểu.",
  heroImageUrl: "https://images.unsplash.com/photo-1544396821-4dd40b938ad3?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-file-export",
  colorClass: "bg-blue-50 text-blue-600",
  benefits: [
    { iconClass: "fa-solid fa-file-word", title: "PDF sang Word (.docx)", description: "Chuyển đổi hoàn hảo giữ nguyên Font chữ, Heading, lề trang và ngắt đoạn." },
    { iconClass: "fa-solid fa-file-excel", title: "PDF sang Excel (.xlsx)", description: "Thuật toán bóc tách bảng biểu thông minh, tự động xếp đúng dòng/cột mà không bị dồn cục." },
    { iconClass: "fa-solid fa-file-powerpoint", title: "PDF sang PowerPoint", description: "Mỗi trang PDF biến thành 1 Slide, các hình ảnh và text được tách rời để dễ chỉnh sửa." },
    { iconClass: "fa-solid fa-image", title: "PDF sang Ảnh (JPG/PNG)", description: "Xuất file PDF ra thư mục chứa hàng loạt hình ảnh chất lượng cao." },
    { iconClass: "fa-solid fa-file-compress", title: "Nén giảm dung lượng PDF", description: "Giảm kích thước file PDF từ 50MB xuống còn 5MB để dễ dàng gửi qua Email mà ảnh không bị mờ." }
  ],
  detailedSections: [
    {
      title: "Chuyển đổi hình ảnh thành văn bản (OCR Converter)",
      description: "Nhiều file PDF thực chất chỉ là những bức ảnh chụp được ghép lại. Trình chuyển đổi thông thường sẽ thất bại. Nhưng công cụ của chúng tôi được trang bị OCR đa ngôn ngữ, quét sâu vào từng bức ảnh để nhận diện chữ và trích xuất ra file Word hoàn thiện.",
      imagePosition: "right",
      iconClass: "fa-solid fa-eye",
      imageUrl: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Gộp và Tách file thần tốc",
      description: "Kéo thả 5 file PDF riêng lẻ của các báo cáo tháng và nhấn 'Gộp (Merge)'. Trong vòng 3 giây, bạn có một cuốn báo cáo Quý hoàn chỉnh. Hoặc ngược lại, cắt bỏ trang số 3 và số 7 khỏi bản Hợp đồng để gửi cho đối tác.",
      imagePosition: "left",
      iconClass: "fa-solid fa-object-ungroup",
      imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800"
    }
  ],
  howItWorks: [
    { step: '01', title: 'Tải file PDF lên', description: 'Kéo thả file PDF bảng biểu hoặc báo cáo vào ứng dụng.', iconClass: 'fa-solid fa-file-arrow-up' },
    { step: '02', title: 'Chọn định dạng', description: 'Chọn xuất ra Word, Excel, PowerPoint hoặc Ảnh JPG.', iconClass: 'fa-solid fa-sliders' },
    { step: '03', title: 'Tải xuống ngay', description: 'Quá trình hoàn tất trong 3 giây và bạn có thể chỉnh sửa file mới.', iconClass: 'fa-solid fa-download' }
  ],
  bentoBoxes: [
    { title: 'Chuyển PDF sang Excel', description: 'Giữ nguyên cấu trúc dòng cột của báo cáo tài chính.', iconClass: 'fa-solid fa-file-excel', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?auto=format&fit=crop&q=80&w=800' },
    { title: 'Sang PowerPoint', description: 'Biến mỗi trang thành 1 slide.', iconClass: 'fa-solid fa-file-powerpoint', colSpan: 1 },
    { title: 'Sang Word (.docx)', description: 'Chữ không bị lỗi font.', iconClass: 'fa-solid fa-file-word', colSpan: 1 },
    { title: 'Công nghệ OCR Nhận diện chữ', description: 'Quét các file PDF là hình ảnh và trích xuất thành chữ có thể chỉnh sửa.', iconClass: 'fa-solid fa-eye', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Công việc kế toán đòi hỏi tôi phải copy số liệu từ hóa đơn PDF sang Excel rất nhiều. Tính năng chuyển đổi PDF to Excel của công cụ này độ chính xác 100%, không bị xô lệch ô, tiết kiệm cho tôi 1/3 thời gian làm việc mỗi ngày.",
    author: "Thu Hằng",
    role: "Kế toán trưởng"
  },
  faq: [
    { question: "Chuyển đổi file có giữ nguyên được chữ ký mộc đỏ không?", answer: "Có. Các hình ảnh (như logo, chữ ký, con dấu đỏ) sẽ được giữ nguyên dưới dạng đối tượng Image và chèn đúng vị trí trên file Word đầu ra." },
    { question: "Bảo mật tài liệu thế nào khi tải lên server chuyển đổi?", answer: "Quá trình chuyển đổi diễn ra tự động. Ngay khi bạn tải file đầu ra về máy, toàn bộ file gốc và file kết quả sẽ bị xóa vĩnh viễn khỏi server (Zero-log policy) để đảm bảo bảo mật." }
  ]
};
