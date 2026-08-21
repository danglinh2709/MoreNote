import { FeatureData } from "../featureContent";

export const tuToChuc: FeatureData = {
  title: "Tự tổ chức",
  heroHeadline: "Xây dựng không gian làm việc của riêng bạn",
  heroDescription: "Tạm biệt mớ bòng bong tài liệu không lối thoát. Khung làm việc linh hoạt của MoreNote cho phép bạn tùy ý cấu trúc lại mọi thứ từ một ghi chú đơn giản đến toàn bộ tài liệu của cả một tập đoàn.",
  heroImageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-sitemap",
  colorClass: "bg-purple-50 text-purple-600",
  benefits: [
    { iconClass: "fa-solid fa-folder-tree", title: "Thư mục lồng nhau", description: "Tổ chức không giới hạn số tầng thư mục (Nested folders). Tạo ra các cây cấu trúc phân cấp sâu đến mức nào bạn muốn." },
    { iconClass: "fa-solid fa-tags", title: "Hệ thống Tag thông minh", description: "Gắn thẻ màu sắc để phân loại và truy xuất thông tin chéo. Một tài liệu có thể thuộc về nhiều Tag khác nhau." },
    { iconClass: "fa-solid fa-link", title: "Backlinks 2 chiều", description: "Kết nối các ghi chú liên quan với nhau để tạo ra mạng lưới kiến thức (Knowledge Graph) giống như não bộ con người." },
    { iconClass: "fa-solid fa-table-columns", title: "Giao diện Workspace", description: "Mở nhiều cửa sổ ghi chú cùng lúc (Split View) hoặc ghim các tài liệu quan trọng lên Sidebar." },
    { iconClass: "fa-solid fa-arrows-to-dot", title: "Tập trung nội dung", description: "Hệ thống mục lục (Table of Contents) tự động tạo ra từ các Heading, giúp cuộn nhanh đến nội dung cần tìm." }
  ],
  detailedSections: [
    {
      title: "Cấu trúc linh hoạt không giới hạn",
      description: "Bất kể bạn đang quản lý 10 hay 10,000 tài liệu, hệ thống cây thư mục giúp bạn phân tầng kiến thức chuẩn xác. Bạn có thể kéo và thả để di chuyển hàng ngàn trang tài liệu vào các không gian làm việc mới chỉ trong chớp mắt mà không lo đứt gãy liên kết (Broken links).",
      imagePosition: "left",
      iconClass: "fa-solid fa-layer-group",
      imageUrl: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Bộ não thứ hai (Second Brain)",
      description: "Đừng cố nhớ mọi thứ. Tính năng Mạng lưới tri thức (Knowledge Graph) liên kết chéo tự động hiển thị mối quan hệ giữa các tài liệu rời rạc. Càng nạp nhiều dữ liệu, mạng lưới của bạn càng trở nên thông minh, tạo ra những ý tưởng đột phá từ sự liên kết bất ngờ.",
      imagePosition: "right",
      iconClass: "fa-solid fa-diagram-project",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Tùy biến với Properties (Thuộc tính)",
      description: "Không chỉ là văn bản, bạn có thể biến trang tài liệu thành một Cơ sở dữ liệu (Database) thực thụ. Thêm các trường dữ liệu tùy chỉnh như: Trạng thái (Status), Ngày hoàn thành (Date), Người phụ trách (Assignee) để quản lý dự án hiệu quả.",
      imagePosition: "left",
      iconClass: "fa-solid fa-database",
      imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
    }
  ],
  useCases: [
    { title: 'Sinh viên', description: 'Sắp xếp tài liệu môn học theo thư mục và cây thư mục.', iconClass: 'fa-solid fa-book' },
    { title: 'Doanh nhân', description: 'Lưu trữ hợp đồng, hóa đơn và phân quyền truy cập.', iconClass: 'fa-solid fa-briefcase' },
    { title: 'Freelancer', description: 'Tạo Wiki cá nhân để lưu quy trình làm việc chuẩn.', iconClass: 'fa-solid fa-laptop-code' },
    { title: 'Nhà nghiên cứu', description: 'Xây dựng phương pháp Zettelkasten với mạng lưới backlink.', iconClass: 'fa-solid fa-network-wired' }
  ],
  integrations: [
    { name: 'Google Drive', iconClass: 'fa-brands fa-google-drive' },
    { name: 'Dropbox', iconClass: 'fa-brands fa-dropbox' },
    { name: 'OneDrive', iconClass: 'fa-brands fa-windows' }
  ],
  testimonial: {
    quote: "Hệ thống Backlinks của MoreNote thực sự thay đổi cách tôi nghiên cứu. Tôi không còn phải vất vả nhớ xem mình đã lưu tài liệu ở thư mục nào nữa. Mọi thứ đều liên kết logic với nhau.",
    author: "Trần Mai Anh",
    role: "Nghiên cứu viên khoa học"
  },
  faq: [
    { question: "Backlinks là gì?", answer: "Backlinks là khả năng liên kết 2 chiều giữa 2 bản ghi chú. Khi ghi chú A link tới ghi chú B, thì ở cuối ghi chú B sẽ hiển thị danh sách các ghi chú đã nhắc đến nó (bao gồm cả ghi chú A)." },
    { question: "Tôi có thể tổ chức bao nhiêu tầng thư mục?", answer: "Hệ thống cho phép bạn tạo thư mục lồng nhau (Nested folders) KHÔNG GIỚI HẠN số tầng." },
    { question: "Làm sao để tìm kiếm theo Tag?", answer: "Bạn chỉ cần gõ '#' kèm tên tag trên thanh tìm kiếm hoặc click trực tiếp vào một Tag đang hiển thị. Hệ thống sẽ tự động lọc ra toàn bộ tài liệu chứa thẻ đó." },
    { question: "Giao diện Split View hoạt động như thế nào?", answer: "Bạn có thể giữ phím Ctrl/Cmd và click vào một tài liệu để mở nó ở nửa bên kia màn hình. Điều này rất tiện lợi khi bạn cần đối chiếu dữ liệu giữa 2 văn bản." }
  ]
};
