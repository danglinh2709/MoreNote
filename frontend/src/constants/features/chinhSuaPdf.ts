import { FeatureData } from "../featureContent";

export const chinhSuaPdf: FeatureData = {
  title: "Trình chỉnh sửa PDF",
  heroHeadline: "Không cần tải thêm app, sửa PDF trực tiếp",
  heroDescription: "File PDF không còn là 'đóng băng'. MoreNote tích hợp sẵn trình chỉnh sửa PDF mạnh mẽ, cho phép bạn ghi chú, ký tên, đóng dấu và thảo luận trực tiếp trên nền file PDF ngay bên trong sổ tay.",
  heroImageUrl: "https://images.unsplash.com/photo-1618044733300-9472054094ee?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-file-pdf",
  colorClass: "bg-red-50 text-red-600",
  benefits: [
    { iconClass: "fa-solid fa-pen", title: "Ký tên điện tử (E-Sign)", description: "Tạo chữ ký số, lưu lại mẫu chữ ký cá nhân và chèn vào các hợp đồng PDF chỉ với 1 click." },
    { iconClass: "fa-solid fa-highlighter", title: "Đánh dấu văn bản", description: "Bôi vàng (Highlight), gạch dưới (Underline) hoặc gạch ngang (Strikethrough) các câu quan trọng." },
    { iconClass: "fa-solid fa-comment-dots", title: "Ghi chú & Bình luận", description: "Thêm Sticky Notes, Textbox bình luận vào lề trang giấy để trao đổi với đồng nghiệp." },
    { iconClass: "fa-solid fa-shapes", title: "Chèn hình khối & Tem", description: "Đóng dấu 'APPROVED', 'CONFIDENTIAL' hoặc vẽ mũi tên, vòng tròn khoanh vùng những lỗi sai." },
    { iconClass: "fa-solid fa-object-group", title: "Tái tổ chức trang (Reorder)", description: "Kéo thả để đảo vị trí các trang giấy, xóa bỏ trang thừa hoặc trích xuất (Extract) 1 trang ra file riêng." }
  ],
  detailedSections: [
    {
      title: "Liên kết sâu (Deep Linking) với Ghi chú",
      description: "Tính năng độc quyền của MoreNote: Bạn có thể sao chép một đoạn văn bản bên trong file PDF và dán sang trang Ghi chú (Note). Khi bạn click vào đoạn ghi chú đó, hệ thống sẽ mở file PDF và cuộn thẳng đến đúng vị trí trang giấy chứa đoạn văn bản gốc.",
      imagePosition: "right",
      iconClass: "fa-solid fa-link",
      imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Hỏi đáp nội dung PDF bằng AI",
      description: "Nhận được một hợp đồng tiếng Anh dài 50 trang? Đừng đọc thủ công. Mở chế độ AI PDF, hỏi 'Hợp đồng này quy định điều khoản phạt chậm thanh toán như thế nào?', AI sẽ quét 50 trang và đưa ra câu trả lời bằng tiếng Việt ngay lập tức.",
      imagePosition: "left",
      iconClass: "fa-solid fa-robot",
      imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800"
    }
  ],
  bentoBoxes: [
    { title: 'Ký tên điện tử E-Sign', description: 'Lưu trữ chữ ký và đóng dấu tài liệu pháp lý cực nhanh.', iconClass: 'fa-solid fa-signature', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1618044733300-9472054094ee?auto=format&fit=crop&q=80&w=800' },
    { title: 'Highlight văn bản', description: 'Làm nổi bật ý quan trọng.', iconClass: 'fa-solid fa-highlighter', colSpan: 1 },
    { title: 'Sticky Notes', description: 'Dán ghi chú vàng lên PDF.', iconClass: 'fa-solid fa-note-sticky', colSpan: 1 },
    { title: 'Gộp và Tách trang', description: 'Kéo thả để tổ chức lại một file tài liệu PDF dày hàng trăm trang.', iconClass: 'fa-solid fa-object-group', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Tôi học ngành Luật nên phải đọc án lệ file PDF hằng ngày. Tính năng bôi highlight và Deep Linking của MoreNote giúp tôi tra cứu lại các điều luật một cách thần tốc mà không cần lật lại hàng trăm trang giấy.",
    author: "Bùi Văn Hiếu",
    role: "Sinh viên Đại học Luật"
  },
  faq: [
    { question: "Chỉnh sửa xong có lưu đè lên file gốc không?", answer: "Mặc định, các Annotation (highlight, chữ ký) sẽ được lưu dưới dạng một lớp phủ (Layer) bên trong hệ thống MoreNote để không làm hỏng file gốc. Khi bạn chọn 'Export', nó mới được nén dính chặt (Flatten) vào file PDF mới." },
    { question: "Tôi có thể sửa nội dung chữ có sẵn trên file PDF không?", answer: "Không. Để đảm bảo tính toàn vẹn pháp lý của tài liệu, công cụ của chúng tôi không cho phép thay đổi hay xóa chữ gốc của file PDF. Bạn chỉ có thể đánh dấu, vẽ thêm, hoặc chèn chữ mới lên trên." }
  ]
};
