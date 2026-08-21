import { FeatureData } from "../featureContent";

export const timKiemNangCao: FeatureData = {
  title: "Tìm kiếm nâng cao",
  heroHeadline: "Tìm kim đáy bể trong chớp mắt",
  heroDescription: "Bạn không cần phải nhớ mình đã cất tài liệu ở thư mục nào. Công cụ tìm kiếm toàn văn bản (Full-text Search) siêu tốc sẽ lục tìm trong từng ngóc ngách, từng tệp đính kèm để đưa thông tin đến trước mắt bạn.",
  heroImageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-magnifying-glass",
  colorClass: "bg-rose-50 text-rose-600",
  benefits: [
    { iconClass: "fa-solid fa-filter", title: "Bộ lọc (Filters) chi tiết", description: "Lọc kết quả tìm kiếm theo ngày tạo, người chỉnh sửa cuối, định dạng (ảnh, pdf) và thẻ Tags." },
    { iconClass: "fa-solid fa-magnifying-glass-plus", title: "Tìm trong tệp đính kèm", description: "Máy quét AI có thể đọc nội dung bên trong file PDF, file Word và cả văn bản trong hình ảnh (OCR)." },
    { iconClass: "fa-solid fa-bolt", title: "Điều hướng nhanh (Quick Jump)", description: "Sử dụng phím tắt Ctrl+P (hoặc Cmd+P) để mở hộp tìm kiếm siêu tốc, nhảy đến ghi chú bất kỳ trong 1 giây." },
    { iconClass: "fa-solid fa-clock-rotate-left", title: "Tìm kiếm gần đây", description: "Hệ thống ghi nhớ các từ khóa bạn thường tìm và hiển thị lịch sử truy cập gần nhất để tiết kiệm thao tác." },
    { iconClass: "fa-solid fa-spell-check", title: "Tìm kiếm mờ (Fuzzy Search)", description: "Gõ sai chính tả? Quên dấu câu Tiếng Việt? Đừng lo, thuật toán vẫn hiểu và gợi ý đúng kết quả bạn cần." }
  ],
  detailedSections: [
    {
      title: "Tìm kiếm Thần tốc (Omni Search)",
      description: "Bất kể bạn có 10,000 ghi chú, tốc độ tìm kiếm luôn được tối ưu ở mức mili-giây. Bằng việc xây dựng chỉ mục (Index) chạy ngầm trên thiết bị nội bộ, hệ thống sẽ trả về kết quả gần như tức thời ngay khi ngón tay bạn vừa rời khỏi bàn phím.",
      imagePosition: "right",
      iconClass: "fa-solid fa-bolt-lightning",
      imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Toán tử tìm kiếm (Search Operators)",
      description: "Trở thành người dùng chuyên nghiệp (Power User) với các cú pháp tìm kiếm nâng cao. Gõ cụm từ trong ngoặc kép \"báo cáo tài chính\" để tìm chính xác, hoặc dùng dấu trừ '-2022' để loại bỏ các kết quả chứa năm 2022. Sức mạnh vô biên nằm trong tay bạn.",
      imagePosition: "left",
      iconClass: "fa-solid fa-code",
      imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: '< 50ms', label: 'Thời gian tìm kiếm' },
    { value: 'Full-text', label: 'Quét toàn bộ nội dung' },
    { value: 'OCR', label: 'Tìm chữ trong hình ảnh' },
    { value: 'AI', label: 'Tìm theo ngữ nghĩa hiểu ý' }
  ],
  howItWorks: [
    { step: '01', title: 'Mở thanh Spotlight', description: 'Bấm Ctrl + K (hoặc Cmd + K) ở bất cứ đâu để gọi thanh tìm kiếm.', iconClass: 'fa-solid fa-magnifying-glass' },
    { step: '02', title: 'Nhập từ khóa hoặc câu hỏi', description: 'Ví dụ: \'Tài liệu họp dự án Alpha\' hoặc \'Ai phụ trách marketing?\'', iconClass: 'fa-solid fa-keyboard' },
    { step: '03', title: 'Kết quả tức thì', description: 'Hệ thống trỏ đúng dòng chữ hoặc tự động tổng hợp câu trả lời cho bạn.', iconClass: 'fa-solid fa-bolt' }
  ],
  testimonial: {
    quote: "Tính năng nhận diện chữ trong ảnh (OCR) khi tìm kiếm thật sự cứu rỗi tôi. Tôi chỉ cần chụp ảnh bảng trắng trong phòng họp, sau đó về nhà gõ một từ khóa trên đó là MoreNote tìm ra ngay bức ảnh.",
    author: "Hoàng Long",
    role: "Giám đốc vận hành"
  },
  faq: [
    { question: "Tìm kiếm có phân biệt chữ hoa chữ thường không?", answer: "Mặc định hệ thống tìm kiếm sẽ bỏ qua chữ hoa chữ thường (case-insensitive) và bỏ qua cả dấu Tiếng Việt để bạn dễ dàng tìm kiếm nhất. Tuy nhiên bạn có thể bật công tắc 'Match Case' nếu cần thiết." },
    { question: "Tôi có thể lưu lại các Bộ lọc tìm kiếm không?", answer: "Hoàn toàn được. Bạn có thể lưu một bộ lọc phức tạp (Ví dụ: Các hóa đơn - do tôi tạo - trong tháng trước) thành một Smart Folder (Thư mục thông minh) hiển thị ngay trên thanh công cụ bên trái." }
  ]
};
