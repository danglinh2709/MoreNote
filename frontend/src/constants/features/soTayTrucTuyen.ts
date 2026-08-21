import { FeatureData } from "../featureContent";

export const soTayTrucTuyen: FeatureData = {
  title: "Sổ tay trực tuyến",
  heroHeadline: "Mang cuốn sổ vật lý của bạn lên đám mây",
  heroDescription: "Bạn yêu thích cảm giác lật giở từng trang sổ tay truyền thống nhưng lại muốn sức mạnh tìm kiếm của kỹ thuật số? Sổ tay trực tuyến MoreNote kết hợp cả hai: Giao diện trực quan như sổ thật, kết nối không giới hạn mọi nơi.",
  heroImageUrl: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-book",
  colorClass: "bg-emerald-50 text-emerald-600",
  benefits: [
    { iconClass: "fa-solid fa-layer-group", title: "Tổ chức theo Quyển (Notebooks)", description: "Gom các ghi chú rời rạc thành từng Cuốn sổ: 'Sổ học Tập', 'Sổ Nhật ký', 'Sổ Công việc'." },
    { iconClass: "fa-solid fa-palette", title: "Tùy biến bìa sổ", description: "Thay đổi màu sắc bìa da, chọn hình nền, in dập nổi tên của bạn lên bìa sổ y như ngoài đời thật." },
    { iconClass: "fa-solid fa-bookmark", title: "Dấu kẹp trang (Bookmarks)", description: "Kẹp ruy-băng vào những trang quan trọng để lật mở nhanh chóng vào lần sau." },
    { iconClass: "fa-solid fa-cloud", title: "Truy cập mọi lúc mọi nơi", description: "Đồng bộ hóa đám mây theo thời gian thực. Đang viết dở trên Laptop, lên tàu điện lấy iPad ra viết tiếp." },
    { iconClass: "fa-solid fa-file-export", title: "Xuất ra sách ePub", description: "Biến toàn bộ cuốn sổ tay kỹ thuật số của bạn thành định dạng sách điện tử ePub/PDF để đọc trên Kindle." }
  ],
  detailedSections: [
    {
      title: "Trải nghiệm viết tay với Apple Pencil",
      description: "Dành riêng cho iPad và thiết bị cảm ứng: Ứng dụng hỗ trợ ghi chú bằng bút Stylus cực kỳ mượt mà. Ứng dụng công nghệ chống tỳ tay (Palm Rejection) và nhận diện lực nhấn, mang lại cảm giác viết chân thật nhất, đồng thời AI có thể đọc và tìm kiếm đoạn chữ viết tay đó.",
      imagePosition: "right",
      iconClass: "fa-solid fa-pen-nib",
      imageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Hàng trăm Template (Mẫu) có sẵn",
      description: "Không cần phải tự kẻ bảng vất vả. Khởi tạo trang sổ mới với hàng trăm mẫu giấy (Templates) sẵn có: Giấy kẻ ngang, Giấy Grid vuông (cho Toán), Mẫu kế hoạch tuần (Weekly Planner), Mẫu thu chi tài chính (Budget Tracker). Chọn và bắt đầu dùng ngay.",
      imagePosition: "left",
      iconClass: "fa-solid fa-table",
      imageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800"
    }
  ],
  bentoBoxes: [
    { title: "Đồng bộ hóa mọi thiết bị", description: "Bắt đầu viết trên Mac, tiếp tục trên iPad, và hoàn thiện trên iPhone khi đang đi tàu điện.", iconClass: "fa-solid fa-cloud-arrow-up", colSpan: 2, imageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800" },
    { title: "Viết tay mượt mà", description: "Độ trễ bằng 0 khi dùng Apple Pencil.", iconClass: "fa-solid fa-pen-nib", colSpan: 1 },
    { title: "Chống tì tay", description: "Công nghệ Palm Rejection thông minh.", iconClass: "fa-solid fa-hand", colSpan: 1 },
    { title: "Bảo mật tuyệt đối", description: "Mã hóa AES-256 kết hợp mở khóa bằng FaceID.", iconClass: "fa-solid fa-shield-halved", colSpan: 2, imageUrl: "https://images.unsplash.com/photo-1554200876-041cb304c86d?auto=format&fit=crop&q=80&w=800" }
  ],
  testimonial: {
    quote: "Từ khi dùng sổ tay trực tuyến của MoreNote trên iPad, tôi không còn phải xách một chiếc balo nặng trĩu đựng 4-5 cuốn sổ vật lý đến trường nữa. Mọi thứ nhẹ bẫng và gọn gàng.",
    author: "Gia Bảo",
    role: "Sinh viên Y khoa"
  },
  faq: [
    { question: "Một tài khoản được tạo tối đa bao nhiêu quyển sổ?", answer: "Tất cả các tài khoản (kể cả miễn phí) đều được tạo KHÔNG GIỚI HẠN số lượng Notebook. Tuy nhiên tài khoản miễn phí sẽ có giới hạn về tổng dung lượng lưu trữ đính kèm (ảnh, video)." },
    { question: "Sổ tay của tôi có riêng tư không?", answer: "Tuyệt đối riêng tư. Mọi dữ liệu được mã hóa đầu cuối (End-to-End Encryption) chuẩn AES-256. Bạn thậm chí có thể thiết lập Mật khẩu (hoặc FaceID/TouchID) riêng cho những quyển sổ chứa bí mật cá nhân." }
  ]
};
