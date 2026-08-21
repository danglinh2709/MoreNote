import { FeatureData } from "../featureContent";

export const bieuDoAi: FeatureData = {
  title: "Biểu đồ AI",
  heroHeadline: "Biến dữ liệu khô khan thành biểu đồ trực quan",
  heroDescription: "Bạn có một bảng số liệu dài ngoằng và cần làm báo cáo gấp? Hãy copy nó vào MoreNote, yêu cầu AI 'Vẽ cho tôi một biểu đồ hình tròn', và bùm! Một biểu đồ tương tác tuyệt đẹp xuất hiện chỉ trong 2 giây.",
  heroImageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-chart-pie",
  colorClass: "bg-teal-50 text-teal-600",
  benefits: [
    { iconClass: "fa-solid fa-wand-magic-sparkles", title: "Tạo biểu đồ bằng văn bản", description: "Gõ lệnh: 'Vẽ biểu đồ đường thể hiện doanh thu 2023', AI sẽ tự động viết code Mermaid.js để sinh ra biểu đồ." },
    { iconClass: "fa-solid fa-chart-column", title: "Đa dạng định dạng", description: "Hỗ trợ Biểu đồ cột (Bar), Tròn (Pie), Đường (Line), Biểu đồ phân tán (Scatter) và Sơ đồ tư duy (Mindmap)." },
    { iconClass: "fa-solid fa-palette", title: "Tùy chỉnh màu sắc", description: "Dễ dàng thay đổi bảng màu (Color Palette) của biểu đồ để phù hợp với bộ nhận diện thương hiệu của công ty." },
    { iconClass: "fa-solid fa-table", title: "Liên kết với Table", description: "Biểu đồ tự động thay đổi hình dạng ngay khi bạn thay đổi các con số trong Bảng dữ liệu (Table block) đính kèm." },
    { iconClass: "fa-solid fa-file-export", title: "Xuất file SVG/PNG", description: "Lưu biểu đồ dưới dạng ảnh vector độ phân giải cao để chèn vào slide PowerPoint hoặc bản in." }
  ],
  detailedSections: [
    {
      title: "Vẽ Mindmap và Flowchart tự động",
      description: "Không cần phải dùng chuột kéo thả từng khối vuông tròn mỏi tay. Bạn chỉ cần viết dàn ý bằng các gạch đầu dòng (Bullet points), AI sẽ tự động chuyển đổi chúng thành một Sơ đồ tư duy (Mindmap) hoặc Sơ đồ quy trình (Flowchart) chuẩn xác.",
      imagePosition: "right",
      iconClass: "fa-solid fa-sitemap",
      imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Phân tích dữ liệu Insight",
      description: "AI không chỉ vẽ biểu đồ, nó còn hiểu ý nghĩa của biểu đồ đó. Nhấn nút 'Analyze' (Phân tích), AI sẽ tự động viết một đoạn nhận xét 3 câu về xu hướng tăng giảm, những điểm bất thường (Outliers) trong dữ liệu, giúp bạn làm báo cáo phân tích sâu sắc hơn.",
      imagePosition: "left",
      iconClass: "fa-solid fa-magnifying-glass-chart",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    }
  ],
  bentoBoxes: [
    { title: 'Sinh biểu đồ từ văn bản', description: 'Chỉ cần mô tả bằng text, AI sẽ vẽ ra biểu đồ cột, tròn, đường.', iconClass: 'fa-solid fa-wand-magic-sparkles', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
    { title: 'Mindmap tự động', description: 'Dàn ý thành Sơ đồ tư duy.', iconClass: 'fa-solid fa-sitemap', colSpan: 1 },
    { title: 'Màu sắc tự chỉnh', description: 'Thích ứng theo nhận diện Cty.', iconClass: 'fa-solid fa-palette', colSpan: 1 },
    { title: 'Liên kết với dữ liệu Excel', description: 'Dán số liệu vào Table, biểu đồ sẽ tự động nhún nhảy thay đổi theo thời gian thực.', iconClass: 'fa-solid fa-chart-line', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Việc tạo sơ đồ Flowchart để làm tài liệu kỹ thuật (Document) trước đây ngốn của tôi cả ngày trời. Giờ thì tôi chỉ việc gõ mô tả bằng chữ, AI vẽ sơ đồ ra đẹp và chuẩn xác đến bất ngờ.",
    author: "Đình Trung",
    role: "System Analyst"
  },
  faq: [
    { question: "MoreNote dùng engine gì để vẽ biểu đồ?", answer: "Chúng tôi tích hợp Mermaid.js và Chart.js ở dưới nền, kết hợp với AI để tự động tạo ra mã code vẽ hình. Bạn hoàn toàn có thể sửa tay đoạn code này nếu muốn." },
    { question: "Tôi có thể import dữ liệu từ Excel vào không?", answer: "Có. Bạn chỉ cần Copy vùng dữ liệu trên Excel (hoặc Google Sheets) và Paste thẳng vào MoreNote. Nó sẽ biến thành Table, sau đó bạn gọi AI để vẽ biểu đồ từ Table đó." }
  ]
};
