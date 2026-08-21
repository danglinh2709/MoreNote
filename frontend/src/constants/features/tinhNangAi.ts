import { FeatureData } from "../featureContent";

export const tinhNangAi: FeatureData = {
  title: "Tính năng AI",
  heroHeadline: "Viết mượt mà hơn với Trợ lý AI thế hệ mới",
  heroDescription: "Bạn đang gặp bế tắc trong việc viết lách? AI của MoreNote không chỉ hiểu ý bạn, mà còn biến ý tưởng thô thành câu chữ chau chuốt, chuyên nghiệp. Viết nhanh hơn x10 lần mà vẫn giữ nguyên phong cách cá nhân của bạn.",
  heroImageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-wand-magic-sparkles",
  colorClass: "bg-fuchsia-50 text-fuchsia-600",
  benefits: [
    { iconClass: "fa-solid fa-pen-to-square", title: "Tự động viết tiếp", description: "Bí ý tưởng? Trợ lý AI sẽ đọc bối cảnh văn bản và gợi ý viết tiếp đoạn văn bạn đang bỏ dở một cách logic nhất." },
    { iconClass: "fa-solid fa-compress", title: "Tóm tắt thông minh", description: "Đọc tài liệu PDF dài hàng chục trang và yêu cầu AI trích xuất 5 ý chính quan trọng nhất chỉ trong 1 cú click." },
    { iconClass: "fa-solid fa-language", title: "Dịch thuật tức thì", description: "Dịch tài liệu sang hơn 50 ngôn ngữ mà không làm phá vỡ định dạng (bảng biểu, in đậm) của văn bản gốc." },
    { iconClass: "fa-solid fa-spell-check", title: "Sửa lỗi chính tả & Ngữ pháp", description: "Công cụ tự động gạch chân và sửa các lỗi sai ngữ pháp, văn phong tối nghĩa trong Tiếng Việt và Tiếng Anh." },
    { iconClass: "fa-solid fa-brain", title: "Giải thích khái niệm", description: "Bôi đen một thuật ngữ chuyên ngành khó hiểu, AI sẽ giải thích lại bằng ngôn ngữ bình dân, dễ tiếp cận." }
  ],
  detailedSections: [
    {
      title: "Phá vỡ giới hạn sáng tạo (Brainstorming)",
      description: "Khi đối mặt với một trang giấy trắng trống rỗng, hãy để AI tạo dàn ý chi tiết, đề xuất 10 tiêu đề bài viết hấp dẫn, hoặc lập bảng phân tích SWOT cho ý tưởng khởi nghiệp của bạn. Hàng trăm bộ công cụ Prompt (Câu lệnh) có sẵn giúp bạn khai thác triệt để sức mạnh của trí tuệ nhân tạo mà không cần phải là chuyên gia.",
      imagePosition: "right",
      iconClass: "fa-solid fa-lightbulb",
      imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Trau chuốt câu từ chuẩn mực",
      description: "Bôi đen một đoạn văn và yêu cầu AI 'Làm lại nó'. Không chỉ bắt lỗi chính tả ngữ pháp, AI còn giúp bạn viết lại theo các tông giọng khác nhau: biến một đoạn nháp cộc lốc thành email lịch sự, trang trọng gửi khách hàng, hay một status hài hước, dí dỏm để đăng tải lên Facebook.",
      imagePosition: "left",
      iconClass: "fa-solid fa-highlighter",
      imageUrl: "https://images.unsplash.com/photo-1587614313085-5da51cebd8ac?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Hỏi đáp với toàn bộ tài liệu của bạn (Chat with Docs)",
      description: "Đây là tính năng mang tính cách mạng. Không chỉ tạo nội dung mới, bạn có thể trò chuyện trực tiếp với kho tài liệu cũ của mình. Hãy hỏi: 'Tuần trước tôi đã ghi chú gì về dự án thiết kế UI?' - AI sẽ quét hàng nghìn ghi chú của bạn và tổng hợp ra câu trả lời chính xác kèm theo link dẫn đến bản gốc.",
      imagePosition: "right",
      iconClass: "fa-solid fa-comments",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: "10x", label: "Tăng tốc độ viết" },
    { value: "50+", label: "Ngôn ngữ hỗ trợ" },
    { value: "2s", label: "Thời gian phản hồi" },
    { value: "99%", label: "Độ chính xác ngữ pháp" }
  ],
  howItWorks: [
    { step: "01", title: "Ra lệnh", description: "Bôi đen đoạn văn hoặc gõ phím '/' và yêu cầu AI làm bất cứ điều gì bạn muốn.", iconClass: "fa-solid fa-keyboard" },
    { step: "02", title: "AI Xử lý", description: "Mô hình ngôn ngữ lớn (LLM) phân tích ngữ cảnh và sáng tạo nội dung trong 2 giây.", iconClass: "fa-solid fa-microchip" },
    { step: "03", title: "Hoàn thiện", description: "Chèn ngay kết quả vào bài viết, yêu cầu viết lại, hoặc lưu thành một ghi chú mới.", iconClass: "fa-solid fa-check-double" }
  ],
  testimonial: {
    quote: "Tính năng Chat with Docs thực sự là một phép màu. Thay vì phải dùng thanh tìm kiếm và đọc lại cả trăm trang tài liệu cũ, tôi chỉ việc hỏi AI. Tiết kiệm cho tôi ít nhất 2 giờ mỗi ngày.",
    author: "Phạm Quốc Bảo",
    role: "Content Creator"
  },
  faq: [
    { question: "Tính năng AI có hỗ trợ Tiếng Việt tốt không?", answer: "Hệ thống AI của chúng tôi sử dụng mô hình LLM (Large Language Model) tiên tiến nhất, được tinh chỉnh (fine-tune) đặc biệt trên lượng dữ liệu Tiếng Việt khổng lồ, đảm bảo câu văn mượt mà, đúng ngữ pháp và ngữ cảnh văn hóa." },
    { question: "Dữ liệu của tôi có bị dùng để huấn luyện AI không?", answer: "Tuyệt đối không. Quyền riêng tư của bạn là ưu tiên số 1. Dữ liệu tài liệu của bạn không bao giờ được gửi lại để huấn luyện mô hình AI của bên thứ 3 (OpenAI, Anthropic) và sẽ bị xóa ngay lập tức sau khi xử lý." },
    { question: "Tôi có bị giới hạn số lần sử dụng AI không?", answer: "Với tài khoản miễn phí, bạn được cấp 50 credit AI mỗi tháng. Để sử dụng không giới hạn (Unlimited), bạn có thể nâng cấp lên gói Pro hoặc gói Enterprise." }
  ]
};
