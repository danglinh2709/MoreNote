import { FeatureData } from "../featureContent";

export const ghiChu: FeatureData = {
  title: "Ghi chú",
  heroHeadline: "Không gian viết lách hoàn hảo, không rào cản",
  heroDescription: "Nắm bắt luồng suy nghĩ của bạn với trình soạn thảo văn bản siêu việt. MoreNote xóa bỏ mọi rào cản kỹ thuật, mang lại cho bạn không gian viết lách thuần khiết nhất. Tốc độ chớp nhoáng, giao diện tối giản và đồng bộ thời gian thực trên mọi thiết bị.",
  heroImageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-pen-nib",
  colorClass: "bg-blue-50 text-blue-600",
  benefits: [
    { iconClass: "fa-solid fa-bolt", title: "Tốc độ chớp nhoáng", description: "Mở ứng dụng và gõ ngay lập tức. Ý tưởng của bạn được lưu trữ an toàn trước khi bạn kịp quên." },
    { iconClass: "fa-solid fa-text-height", title: "Định dạng phong phú", description: "Hỗ trợ chuẩn Markdown, chèn ảnh, bảng biểu, công thức toán học LaTeX và định dạng code chuyên nghiệp." },
    { iconClass: "fa-solid fa-cloud-arrow-up", title: "Đồng bộ đa nền tảng", description: "Làm việc trên điện thoại, máy tính bảng và web một cách liền mạch. Mọi thay đổi phản hồi tức thì." },
    { iconClass: "fa-solid fa-clock-rotate-left", title: "Lịch sử phiên bản", description: "Khôi phục lại bất kỳ đoạn văn nào bạn đã vô tình xóa nhờ hệ thống lưu trữ lịch sử theo từng phút." },
    { iconClass: "fa-solid fa-file-export", title: "Xuất bản dễ dàng", description: "Xuất ghi chú ra PDF, Word hoặc biến nó thành một trang web công khai chỉ bằng một cú click." }
  ],
  detailedSections: [
    {
      title: "Trải nghiệm viết không rào cản (Distraction-Free)",
      description: "Giao diện tối giản loại bỏ mọi thanh menu cồng kềnh, đưa bạn vào trạng thái 'Flow' tập trung sâu. Tính năng tự động lưu (auto-save) chạy ngầm đảm bảo bạn không bao giờ mất đi dù chỉ một dấu phẩy. Màn hình tự động chuyển sang chế độ tối (Dark Mode) để bảo vệ mắt khi bạn làm việc vào ban đêm.",
      imagePosition: "right",
      iconClass: "fa-solid fa-keyboard",
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Định dạng nâng cao với Slash Menu (/)",
      description: "Quên đi việc phải dùng chuột để bôi đen, chọn font chữ. Chỉ cần gõ dấu '/' để mở ra một menu quyền năng. Bạn có thể chèn tiêu đề (Heading), danh sách công việc (Checkbox), khối mã nguồn đa ngôn ngữ (Code block), nhúng video YouTube, hình ảnh, hoặc thiết lập bảng tính chỉ trong 1 giây.",
      imagePosition: "left",
      iconClass: "fa-solid fa-bolt-lightning",
      imageUrl: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Tổ chức nội dung bằng Khối (Blocks)",
      description: "Mọi thứ trong MoreNote đều là một Khối (Block). Một đoạn văn, một bức ảnh, một danh sách đều có thể dễ dàng được kéo thả (Drag & Drop) để sắp xếp lại bố cục trang. Điều này mang lại sự linh hoạt tuyệt đối so với các trình soạn thảo văn bản truyền thống.",
      imagePosition: "right",
      iconClass: "fa-solid fa-cubes",
      imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800"
    }
  ],
  bentoBoxes: [
    { title: 'Trải nghiệm viết tinh gọn', description: 'Bố cục ẩn đi mọi công cụ thừa, giúp bạn tập trung 100% vào dòng suy nghĩ.', iconClass: 'fa-solid fa-pen-fancy', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800' },
    { title: 'Markdown tích hợp', description: 'Gõ phím siêu tốc không cần dùng chuột.', iconClass: 'fa-brands fa-markdown', colSpan: 1 },
    { title: 'Gắn thẻ Tags', description: 'Tổ chức không giới hạn.', iconClass: 'fa-solid fa-tags', colSpan: 1 },
    { title: 'Mẫu Template', description: 'Hàng trăm mẫu có sẵn cho mọi nhu cầu.', iconClass: 'fa-solid fa-layer-group', colSpan: 2, imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800' }
  ],
  testimonial: {
    quote: "Từ khi chuyển sang dùng tính năng Ghi chú của MoreNote, năng suất của tôi đã tăng gấp đôi. Nó siêu nhanh, không bao giờ bị lỗi và giao diện vô cùng tinh tế, giống như một tờ giấy trắng thông minh vậy.",
    author: "Nguyễn Hải Đăng",
    role: "Senior Software Engineer"
  },
  faq: [
    { question: "Tôi có thể sử dụng Ghi chú khi không có Internet (Offline) không?", answer: "Hoàn toàn được. Hệ thống lưu trữ đệm (Local Cache) sẽ tự động lưu bài viết của bạn trên thiết bị. Ngay khi có mạng trở lại, mọi thứ sẽ tự động đồng bộ mượt mà lên đám mây." },
    { question: "MoreNote có hỗ trợ Markdown không?", answer: "Có, chúng tôi hỗ trợ 100% cú pháp Markdown tiêu chuẩn (CommonMark), cùng với các phím tắt quen thuộc giúp bạn viết nhanh hơn mà không cần rời tay khỏi bàn phím." },
    { question: "Giới hạn dung lượng của một ghi chú là bao nhiêu?", answer: "Không có giới hạn độ dài cho văn bản. Bạn có thể viết một cuốn tiểu thuyết dài hàng ngàn trang trong một ghi chú duy nhất mà ứng dụng vẫn hoạt động mượt mà." },
    { question: "Làm sao để chèn mã nguồn (Code)?", answer: "Chỉ cần gõ ``` kèm theo tên ngôn ngữ (ví dụ: ```javascript) để tạo một khối code block với đầy đủ tính năng highlight cú pháp (Syntax highlighting)." }
  ]
};
