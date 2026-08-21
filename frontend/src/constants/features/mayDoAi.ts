import { FeatureData } from "../featureContent";

export const mayDoAi: FeatureData = {
  title: "Máy dò AI (AI Detector)",
  heroHeadline: "Bảo vệ tính nguyên bản trong từng con chữ",
  heroDescription: "Bạn là giáo viên chấm luận văn? Hoặc một biên tập viên nhận bài từ cộng tác viên? AI Detector sẽ quét và chấm điểm phần trăm xác suất bài viết này là do con người viết hay do ChatGPT sinh ra.",
  heroImageUrl: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-shield-halved",
  colorClass: "bg-slate-50 text-slate-600",
  benefits: [
    { iconClass: "fa-solid fa-check-double", title: "Độ chính xác cao", description: "Thuật toán được huấn luyện trên hàng triệu văn bản do GPT-3, GPT-4, Claude và Gemini tạo ra để phát hiện 'dấu vân tay' của AI." },
    { iconClass: "fa-solid fa-highlighter", title: "Đánh dấu từng câu", description: "Không chỉ đưa ra con số tổng, hệ thống bôi đỏ chính xác những câu văn có biểu hiện mượt mà một cách máy móc." },
    { iconClass: "fa-solid fa-chart-bar", title: "Phân tích độ phức tạp", description: "Đánh giá chỉ số Burstiness (sự đa dạng độ dài câu) và Perplexity (độ khó đoán) để phân biệt người và máy." },
    { iconClass: "fa-solid fa-language", title: "Hỗ trợ Tiếng Việt", description: "Là một trong số ít công cụ AI Detector trên thị trường có khả năng phát hiện văn bản AI tạo ra bằng Tiếng Việt với độ tin cậy cao." },
    { iconClass: "fa-solid fa-file-pdf", title: "Quét file hàng loạt", description: "Tải lên 50 bài luận văn (PDF/Word) cùng lúc, hệ thống sẽ tự động quét và trả về báo cáo tổng hợp." }
  ],
  detailedSections: [
    {
      title: "Trợ thủ đắc lực cho ngành Giáo dục",
      description: "Trong thời đại AI tạo sinh bùng nổ, việc xác minh tính trung thực của học sinh trở nên cực kỳ khó khăn. Công cụ của MoreNote hoạt động như một màng lọc tin cậy, giúp giáo viên đánh giá đúng nỗ lực thực sự của học sinh, ngăn chặn gian lận học thuật hiệu quả.",
      imagePosition: "right",
      iconClass: "fa-solid fa-graduation-cap",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Duy trì chất lượng SEO cho Blog",
      description: "Google ngày càng hạ thấp thứ hạng các trang web sử dụng 100% nội dung AI sinh ra (Spam content). Nếu bạn thuê người viết content, hãy quét bài của họ qua hệ thống của chúng tôi để đảm bảo bài viết có 'hồn' của con người, an toàn cho chiến lược SEO dài hạn.",
      imagePosition: "left",
      iconClass: "fa-solid fa-search",
      imageUrl: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: '92%', label: 'Độ chính xác dò AI' },
    { value: 'GPT-4', label: 'Phát hiện nội dung' },
    { value: '50', label: 'Quét bài luận cùng lúc' },
    { value: 'Bôi đỏ', label: 'Đánh dấu từng câu máy viết' }
  ],
  useCases: [
    { title: 'Giáo viên / Học thuật', description: 'Kiểm tra tính trung thực trong bài làm của học sinh.', iconClass: 'fa-solid fa-graduation-cap' },
    { title: 'Chuyên gia SEO', description: 'Đảm bảo bài viết trên web không bị Google phạt vì chứa nội dung spam AI.', iconClass: 'fa-solid fa-search' },
    { title: 'Nhà xuất bản', description: 'Thẩm định chất lượng bản thảo từ cộng tác viên gửi về.', iconClass: 'fa-solid fa-book-open' },
    { title: 'HR Nhân sự', description: 'Lọc bỏ CV xin việc và thư ngỏ (Cover letter) dùng AI viết 100%.', iconClass: 'fa-solid fa-users' }
  ],
  testimonial: {
    quote: "Công cụ này đã giúp phòng nhân sự của chúng tôi loại bỏ được rất nhiều CV và thư xin việc (Cover Letter) được copy-paste toàn bộ từ ChatGPT, giúp tìm ra những ứng viên thực sự tâm huyết.",
    author: "Chị Thảo",
    role: "Trưởng phòng Nhân sự"
  },
  faq: [
    { question: "Kết quả của máy dò AI có chính xác 100% không?", answer: "Không có công cụ nào trên thế giới đạt 100%. Độ chính xác của chúng tôi đạt khoảng 92% đối với văn bản tiếng Anh và 85% với tiếng Việt. Bạn chỉ nên dùng kết quả này như một nguồn tham khảo đáng ngờ, không phải bằng chứng tuyệt đối." },
    { question: "Nếu tôi tự viết nhưng dùng AI để sửa lỗi chính tả thì máy có báo là AI không?", answer: "Thường là Không. Nếu AI chỉ sửa lỗi ngữ pháp nhỏ và giữ nguyên cấu trúc câu (Burstiness) của bạn, hệ thống vẫn nhận diện đó là văn phong con người. Tuy nhiên nếu AI 'Viết lại toàn bộ', nó sẽ bị đánh dấu." }
  ]
};
