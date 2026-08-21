import { FeatureData } from "../featureContent";

export const vietLaiAi: FeatureData = {
  title: "Viết lại AI",
  heroHeadline: "Trau chuốt câu chữ như một chuyên gia",
  heroDescription: "Bạn có ý tưởng nhưng không biết diễn đạt sao cho hay? Chỉ cần viết nháp những gì bạn nghĩ, AI sẽ giúp bạn cấu trúc lại đoạn văn để trở nên chuyên nghiệp, thuyết phục hoặc ngắn gọn hơn tùy theo mục đích.",
  heroImageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead27d8?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-pen-nib",
  colorClass: "bg-purple-50 text-purple-600",
  benefits: [
    { iconClass: "fa-solid fa-briefcase", title: "Văn phong Chuyên nghiệp", description: "Biến một câu phàn nàn lủng củng thành một email gửi đối tác lịch sự, trang trọng và mang tính xây dựng." },
    { iconClass: "fa-solid fa-scissors", title: "Làm ngắn gọn (Summarize)", description: "Cắt bỏ những từ ngữ dư thừa, đi thẳng vào vấn đề chính, rất phù hợp khi viết báo cáo cho Sếp." },
    { iconClass: "fa-solid fa-face-smile", title: "Điều chỉnh Tone giọng", description: "Lựa chọn các phong cách đa dạng: Hài hước, thân thiện, quyết đoán, truyền cảm hứng, v.v." },
    { iconClass: "fa-solid fa-expand", title: "Mở rộng ý tưởng", description: "Biến một câu gạch đầu dòng ngắn ngủi thành một đoạn văn 3-4 câu diễn giải chi tiết, sâu sắc." },
    { iconClass: "fa-solid fa-spell-check", title: "Sửa lỗi hoàn hảo", description: "Quét và sửa mọi lỗi chính tả, sai ngữ pháp, lặp từ trong văn bản của bạn." }
  ],
  detailedSections: [
    {
      title: "Tự động phát hiện văn cảnh",
      description: "Hệ thống AI không chỉ thay đổi từ vựng (đồng nghĩa, trái nghĩa) mà còn phân tích toàn bộ cấu trúc câu dựa trên đối tượng độc giả mà bạn đang hướng tới. Viết một thông báo nghỉ phép gửi phòng nhân sự sẽ khác hoàn toàn với tin nhắn nhờ đồng nghiệp làm hộ việc.",
      imagePosition: "left",
      iconClass: "fa-solid fa-wand-sparkles",
      imageUrl: "https://images.unsplash.com/photo-1587614313085-5da51cebd8ac?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Giữ nguyên bản sắc cá nhân (Voice)",
      description: "Nỗi sợ lớn nhất khi dùng AI là văn bản bị 'máy móc hóa'. Thuật toán 'Tone Match' của MoreNote cho phép bạn cung cấp 3-4 bài viết cũ của chính bạn. AI sẽ học hỏi phong cách đó (cách bạn ngắt câu, dùng từ lóng) để áp dụng vào các bài viết lại sau này.",
      imagePosition: "right",
      iconClass: "fa-solid fa-fingerprint",
      imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
    }
  ],
  testimonial: {
    quote: "Tôi không giỏi văn, thường bị khách hàng phàn nàn vì nhắn tin quá cộc lốc. Tính năng Viết lại AI đã biến tôi thành một nhân viên chăm sóc khách hàng khéo léo, tinh tế. Doanh số cá nhân của tôi tăng rõ rệt.",
    author: "Bích Phương",
    role: "Chuyên viên Sales"
  },
  faq: [
    { question: "Tôi có thể xem lại đoạn văn gốc trước khi bị AI thay thế không?", answer: "Hoàn toàn được. Hệ thống sẽ hiển thị bảng so sánh (Diff) giữa câu gốc của bạn và câu AI đề xuất. Bạn có thể chấp nhận, từ chối, hoặc yêu cầu AI thử lại một phiên bản khác." },
    { question: "AI có làm thay đổi ý nghĩa câu nói của tôi không?", answer: "Không. Trí tuệ nhân tạo được lập trình nghiêm ngặt để chỉ can thiệp vào 'Cách diễn đạt' chứ không thay đổi 'Sự thật' hay 'Ý nghĩa cốt lõi' của đoạn văn." }
  ]
};
