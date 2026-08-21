import { FeatureData } from "../featureContent";

export const caNhanHoa: FeatureData = {
  title: "Cá nhân hóa",
  heroHeadline: "Tùy biến không gian theo phong cách riêng",
  heroDescription: "Không ai giống ai, và không gian làm việc của bạn cũng nên như vậy. Tùy chỉnh màu sắc, giao diện (Themes) và trang trí từng ngóc ngách của ứng dụng để truyền cảm hứng tối đa mỗi khi bạn ngồi vào bàn làm việc.",
  heroImageUrl: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-palette",
  colorClass: "bg-pink-50 text-pink-600",
  benefits: [
    { iconClass: "fa-solid fa-moon", title: "Dark Mode tinh tế", description: "Bảo vệ đôi mắt khi làm việc buổi đêm. Tự động đồng bộ với giao diện của hệ điều hành." },
    { iconClass: "fa-solid fa-images", title: "Ảnh bìa & Icon", description: "Trang trí đầu trang ghi chú bằng Emoji, các biểu tượng 3D tùy chỉnh và hình nền (Cover) chất lượng cao." },
    { iconClass: "fa-solid fa-font", title: "Typography linh hoạt", description: "Lựa chọn font chữ Serif (cổ điển), Sans-Serif (hiện đại) hoặc Mono (dành cho lập trình viên)." },
    { iconClass: "fa-solid fa-table-layout", title: "Sidebar tùy biến", description: "Kéo thả, ẩn hiện các menu bên trái, tạo mục 'Yêu thích' (Favorites) cho các trang hay truy cập." },
    { iconClass: "fa-solid fa-language", title: "Đa ngôn ngữ UI", description: "Giao diện ứng dụng hỗ trợ Tiếng Việt, Tiếng Anh, Nhật, Hàn và nhiều ngôn ngữ khác." }
  ],
  detailedSections: [
    {
      title: "Khơi nguồn cảm hứng (Aesthetics)",
      description: "Một không gian đẹp sẽ kích thích sự sáng tạo. Chọn từ thư viện hàng trăm ảnh bìa chất lượng cao từ Unsplash hoặc tải lên ảnh GIF động cá nhân của bạn. Thay đổi màu nền của các khối văn bản để làm nổi bật thông tin. Sổ tay của bạn, quy tắc nghệ thuật của bạn.",
      imagePosition: "right",
      iconClass: "fa-solid fa-wand-magic-sparkles",
      imageUrl: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Chủ đề (Themes) phong phú",
      description: "Không chỉ dừng lại ở Light và Dark Mode. Bạn có thể áp dụng các bộ Theme do cộng đồng thiết kế: Theme phong cách Cyberpunk neon rực rỡ, hay Theme Minimalist trắng đen tối giản. Bạn thậm chí có thể can thiệp bằng Custom CSS (Dành cho bản Desktop).",
      imagePosition: "left",
      iconClass: "fa-solid fa-swatchbook",
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
    }
  ],
  bentoBoxes: [
    { title: 'Hàng trăm giao diện', description: 'Dark Mode, Light Mode, hay Cyberpunk neon. Chọn chủ đề hợp gu nhất.', iconClass: 'fa-solid fa-palette', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800' },
    { title: 'Màu thẻ Tag', description: 'Cá nhân hóa mọi màu sắc.', iconClass: 'fa-solid fa-tags', colSpan: 1 },
    { title: 'Ảnh Bìa', description: 'Trang trí trang với Unsplash.', iconClass: 'fa-solid fa-image', colSpan: 1 },
    { title: 'Tên miền riêng', description: 'Publish ghi chú của bạn thành một trang web có đuôi yourname.com', iconClass: 'fa-solid fa-globe', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Tôi yêu khả năng chèn một cái ảnh bìa động (GIF) bầu trời sao vào đầu trang nhật ký của mình. Nó làm cho cuốn nhật ký số mang đậm dấu ấn cá nhân hơn bao giờ hết.",
    author: "Mỹ Hạnh",
    role: "Sinh viên Kiến trúc"
  },
  faq: [
    { question: "Tôi có thể đổi Font chữ mặc định của toàn bộ ứng dụng không?", answer: "Có, bạn vào mục Cài đặt (Settings) -> Giao diện (Appearance) -> Font chữ mặc định. Hệ thống cũng cho phép bạn tăng giảm cỡ chữ lớn nhỏ tùy mắt." },
    { question: "Chế độ Dark Mode có hiển thị nền đen chuẩn (OLED Black) không?", answer: "Có. Trên thiết bị di động sử dụng màn hình OLED/AMOLED, ứng dụng sẽ render nền đen sâu tuyệt đối, vừa đẹp mắt vừa giúp tiết kiệm pin đáng kể." }
  ]
};
