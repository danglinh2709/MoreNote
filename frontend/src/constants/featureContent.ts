export interface FeatureData {
  title: string;
  heroHeadline: string;
  heroDescription: string;
  iconClass: string;
  colorClass: string;
  benefits: {
    iconClass: string;
    title: string;
    description: string;
  }[];
  detailedSections?: {
    title: string;
    description: string;
    imagePosition: "left" | "right";
    iconClass: string;
  }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  faq?: {
    question: string;
    answer: string;
  }[];
}

export const featureContent: Record<string, FeatureData> = {
  "ghi-chu": {
    title: "Ghi chú",
    heroHeadline: "Ghi lại mọi ý tưởng, mọi lúc mọi nơi",
    heroDescription: "Nắm bắt luồng suy nghĩ của bạn với trình soạn thảo mạnh mẽ. Không còn giới hạn, chỉ còn sự sáng tạo và tập trung tuyệt đối.",
    iconClass: "fa-solid fa-pen-nib",
    colorClass: "bg-blue-50 text-blue-600",
    benefits: [
      { iconClass: "fa-solid fa-bolt", title: "Tốc độ chớp nhoáng", description: "Ghi chú tức thì. Ý tưởng của bạn được lưu trữ an toàn trước khi bạn kịp quên." },
      { iconClass: "fa-solid fa-text-height", title: "Định dạng phong phú", description: "Hỗ trợ Markdown, chèn ảnh, bảng biểu và định dạng code chuyên nghiệp." },
      { iconClass: "fa-solid fa-cloud-arrow-up", title: "Đồng bộ đa nền tảng", description: "Làm việc trên điện thoại, máy tính bảng và web một cách liền mạch." }
    ],
    detailedSections: [
      {
        title: "Trải nghiệm viết không rào cản",
        description: "Giao diện tối giản loại bỏ mọi sự phân tâm. Tính năng tự động lưu (auto-save) chạy ngầm đảm bảo bạn không bao giờ mất đi dù chỉ một dấu phẩy. Hỗ trợ đầy đủ phím tắt để bạn không cần rời tay khỏi bàn phím.",
        imagePosition: "right",
        iconClass: "fa-solid fa-keyboard"
      },
      {
        title: "Định dạng nâng cao với Slash Menu",
        description: "Gõ '/' để mở menu quyền năng. Chèn heading, checkbox, code block, video YouTube, hoặc bảng tính chỉ trong 1 giây mà không cần dùng chuột. Mọi thứ được thiết kế để theo kịp tốc độ suy nghĩ của bạn.",
        imagePosition: "left",
        iconClass: "fa-solid fa-bolt-lightning"
      }
    ],
    testimonial: {
      quote: "Từ khi chuyển sang dùng tính năng Ghi chú của MoreNote, năng suất của tôi đã tăng gấp đôi. Nó siêu nhanh và giao diện vô cùng tinh tế, giống như một tờ giấy trắng thông minh vậy.",
      author: "Nguyễn Hải Đăng",
      role: "Software Engineer"
    },
    faq: [
      { question: "Tôi có thể sử dụng Ghi chú khi không có Internet (Offline) không?", answer: "Có, hệ thống lưu trữ đệm sẽ tự động lưu bài viết của bạn trên thiết bị. Ngay khi có mạng trở lại, mọi thứ sẽ đồng bộ mượt mà." },
      { question: "Tôi có thể xuất ghi chú ra file PDF không?", answer: "Chắc chắn rồi. Bạn có thể xuất bất kỳ ghi chú nào ra các định dạng PDF, Markdown hoặc HTML chỉ với 2 click." }
    ]
  },
  "tu-to-chuc": {
    title: "Tự tổ chức",
    heroHeadline: "Xây dựng không gian làm việc của riêng bạn",
    heroDescription: "Tạm biệt mớ bòng bong. Sắp xếp mọi thứ từ tài liệu, danh sách công việc đến dự án lớn trong một cấu trúc cây thư mục rõ ràng.",
    iconClass: "fa-solid fa-sitemap",
    colorClass: "bg-purple-50 text-purple-600",
    benefits: [
      { iconClass: "fa-solid fa-folder-tree", title: "Thư mục lồng nhau", description: "Tổ chức không giới hạn số tầng thư mục, linh hoạt theo luồng công việc." },
      { iconClass: "fa-solid fa-tags", title: "Hệ thống Tag thông minh", description: "Gắn thẻ màu sắc để phân loại và truy xuất thông tin chéo dễ dàng." },
      { iconClass: "fa-solid fa-link", title: "Backlinks", description: "Kết nối các ghi chú liên quan với nhau để tạo ra một mạng lưới kiến thức (Zettelkasten)." }
    ],
    detailedSections: [
      {
        title: "Cấu trúc không giới hạn",
        description: "Bất kể bạn đang quản lý 10 hay 10,000 ghi chú, hệ thống cây thư mục dạng lồng nhau (Nested folders) giúp bạn dễ dàng nhóm và thu gọn các chủ đề. Kéo và thả để sắp xếp lại mọi thứ trong tích tắc.",
        imagePosition: "left",
        iconClass: "fa-solid fa-layer-group"
      },
      {
        title: "Khám phá mối liên hệ tiềm ẩn",
        description: "Tính năng Backlinks và Mạng lưới kiến thức (Knowledge Graph) giúp bạn nhìn thấy sự liên kết giữa các ý tưởng mà bạn không hề nhận ra. Càng ghi chú nhiều, bộ não thứ hai của bạn càng trở nên thông minh.",
        imagePosition: "right",
        iconClass: "fa-solid fa-diagram-project"
      }
    ],
    testimonial: {
      quote: "Hệ thống Backlinks của MoreNote thực sự thay đổi cách tôi nghiên cứu. Tôi không còn phải vất vả nhớ xem mình đã lưu tài liệu ở thư mục nào nữa.",
      author: "Trần Mai Anh",
      role: "Nghiên cứu viên"
    }
  },
  "nang-suat": {
    title: "Năng suất",
    heroHeadline: "Tối ưu hóa từng giây phút làm việc",
    heroDescription: "Không chỉ là ghi chú, MoreNote cung cấp công cụ giúp bạn theo dõi tiến độ, quản lý thời gian và đạt được mục tiêu nhanh hơn.",
    iconClass: "fa-solid fa-chart-line",
    colorClass: "bg-green-50 text-green-600",
    benefits: [
      { iconClass: "fa-solid fa-list-check", title: "Quản lý công việc", description: "Biến mọi gạch đầu dòng thành một tác vụ (Task) có thể theo dõi tiến độ." },
      { iconClass: "fa-regular fa-clock", title: "Nhắc nhở & Deadline", description: "Đặt thông báo lịch trình để không bao giờ bỏ lỡ các cuộc hẹn quan trọng." },
      { iconClass: "fa-solid fa-bullseye", title: "Mục tiêu rõ ràng", description: "Chia nhỏ dự án lớn thành các bước thực thi cụ thể, dễ dàng theo dõi." }
    ]
  },
  "cac-doi": {
    title: "Các đội",
    heroHeadline: "Cùng nhau làm việc, kiến tạo tương lai",
    heroDescription: "Xóa bỏ rào cản phòng ban. Xây dựng một nguồn tri thức duy nhất (Single Source of Truth) cho toàn bộ doanh nghiệp của bạn.",
    iconClass: "fa-solid fa-people-group",
    colorClass: "bg-orange-50 text-orange-600",
    benefits: [
      { iconClass: "fa-solid fa-house-user", title: "Teamspaces", description: "Không gian làm việc riêng cho từng phòng ban, dự án với quyền truy cập độc lập." },
      { iconClass: "fa-solid fa-comments", title: "Bình luận & Thảo luận", description: "Trao đổi ý kiến trực tiếp trên từng đoạn văn bản, mention đồng nghiệp dễ dàng." },
      { iconClass: "fa-solid fa-shield-halved", title: "Bảo mật & Quyền hạn", description: "Phân quyền chi tiết (Viewer, Commenter, Editor) cho từng thành viên." }
    ]
  },
  "tinh-nang-ai": {
    title: "Tính năng AI",
    heroHeadline: "Viết mượt mà hơn với Trợ lý AI",
    heroDescription: "Biến ý tưởng thô thành câu chữ hoàn chỉnh. AI của chúng tôi sẽ giúp bạn viết, tóm tắt và lên ý tưởng (brainstorm) chỉ trong vài giây.",
    iconClass: "fa-solid fa-wand-magic-sparkles",
    colorClass: "bg-fuchsia-50 text-fuchsia-600",
    benefits: [
      { iconClass: "fa-solid fa-pen-to-square", title: "Tự động viết tiếp", description: "Bí ý tưởng? Trợ lý AI sẽ gợi ý và viết tiếp đoạn văn bạn đang bỏ dở." },
      { iconClass: "fa-solid fa-compress", title: "Tóm tắt thông minh", description: "Đọc các tài liệu dài hàng chục trang và trích xuất ý chính chỉ trong 1 click." },
      { iconClass: "fa-solid fa-language", title: "Dịch thuật tức thì", description: "Dịch tài liệu sang hơn 50 ngôn ngữ mà không làm mất định dạng." }
    ],
    detailedSections: [
      {
        title: "Brainstorming vô tận",
        description: "Khi đối mặt với trang giấy trắng, hãy để AI tạo dàn ý, đề xuất tiêu đề, hoặc lập danh sách ưu nhược điểm cho bất kỳ chủ đề nào bạn đưa ra. Khai phá sức sáng tạo mạnh mẽ với công cụ Prompts có sẵn.",
        imagePosition: "right",
        iconClass: "fa-solid fa-brain"
      },
      {
        title: "Sửa lỗi và trau chuốt câu từ",
        description: "Không chỉ phát hiện lỗi chính tả và ngữ pháp, AI còn giúp bạn viết lại câu theo nhiều tông giọng khác nhau: chuyên nghiệp để gửi email cho đối tác, hay thân thiện, tự nhiên để đăng lên mạng xã hội.",
        imagePosition: "left",
        iconClass: "fa-solid fa-highlighter"
      }
    ],
    faq: [
      { question: "Tính năng AI có hỗ trợ Tiếng Việt tốt không?", answer: "Hệ thống AI của chúng tôi được huấn luyện đặc biệt trên lượng dữ liệu Tiếng Việt khổng lồ, đảm bảo câu văn mượt mà, đúng ngữ pháp và ngữ cảnh văn hóa." },
      { question: "Dữ liệu của tôi có bị dùng để huấn luyện AI không?", answer: "Tuyệt đối không. Quyền riêng tư của bạn là ưu tiên số 1. Dữ liệu tài liệu của bạn không bao giờ được gửi lại để huấn luyện mô hình AI học máy." }
    ]
  },
  "su-hop-tac": {
    title: "Sự hợp tác",
    heroHeadline: "Hợp tác theo thời gian thực (Real-time)",
    heroDescription: "Chỉnh sửa cùng nhau trên cùng một trang tài liệu, thấy rõ con trỏ chuột của đồng nghiệp. Làm việc từ xa chưa bao giờ dễ dàng thế.",
    iconClass: "fa-solid fa-handshake",
    colorClass: "bg-indigo-50 text-indigo-600",
    benefits: [
      { iconClass: "fa-solid fa-user-group", title: "Đồng chỉnh sửa (Co-edit)", description: "Cùng lúc nhiều người truy cập và chỉnh sửa ghi chú không lo xung đột." },
      { iconClass: "fa-solid fa-clock-rotate-left", title: "Lịch sử phiên bản", description: "Xem lại ai đã thay đổi gì, vào lúc nào và khôi phục lại bất kỳ lúc nào." },
      { iconClass: "fa-solid fa-share-nodes", title: "Chia sẻ liên kết", description: "Xuất bản ghi chú thành một trang web công khai chỉ bằng một cú click." }
    ]
  },
  "web-clipper": {
    title: "Web Clipper",
    heroHeadline: "Lưu lại toàn bộ Internet vào sổ tay",
    heroDescription: "Tiện ích mở rộng trên trình duyệt giúp bạn lưu lại bài báo, công thức nấu ăn, đoạn code hay bất kỳ trang web nào với 1 click.",
    iconClass: "fa-solid fa-scissors",
    colorClass: "bg-teal-50 text-teal-600",
    benefits: [
      { iconClass: "fa-solid fa-newspaper", title: "Lưu nội dung bài viết", description: "Loại bỏ quảng cáo, chỉ lưu lại văn bản và hình ảnh của bài báo." },
      { iconClass: "fa-solid fa-camera", title: "Chụp ảnh màn hình", description: "Chụp toàn bộ trang web hoặc chọn một khu vực tùy ý để lưu trữ." },
      { iconClass: "fa-solid fa-tags", title: "Gắn thẻ tự động", AI: false, description: "Phân loại nhanh nội dung được lưu vào đúng thư mục dự án." }
    ]
  },
  "tim-kiem-nang-cao": {
    title: "Tìm kiếm nâng cao",
    heroHeadline: "Tìm kim đáy bể trong chớp mắt",
    heroDescription: "Không cần nhớ bạn đã lưu tài liệu ở đâu. Hệ thống tìm kiếm toàn văn bản (Full-text Search) sẽ lục tìm trong từng ngóc ngách.",
    iconClass: "fa-solid fa-magnifying-glass",
    colorClass: "bg-rose-50 text-rose-600",
    benefits: [
      { iconClass: "fa-solid fa-filter", title: "Bộ lọc mạnh mẽ", description: "Tìm kiếm theo ngày tạo, người chỉnh sửa, loại tài liệu và thẻ tags." },
      { iconClass: "fa-solid fa-magnifying-glass-plus", title: "Tìm trong tệp đính kèm", description: "Quét nội dung bên trong file PDF, hình ảnh (OCR) và file văn phòng." },
      { iconClass: "fa-solid fa-bolt", title: "Điều hướng nhanh", description: "Sử dụng phím tắt (Ctrl+P / Cmd+P) để nhảy nhanh đến ghi chú bất kỳ." }
    ]
  },
  "quet-tai-lieu": {
    title: "Quét tài liệu",
    heroHeadline: "Số hóa giấy tờ của bạn bằng Camera",
    heroDescription: "Sử dụng ứng dụng MoreNote trên di động để chụp lại hóa đơn, danh thiếp, bảng trắng và chuyển chúng thành tài liệu số.",
    iconClass: "fa-solid fa-expand",
    colorClass: "bg-cyan-50 text-cyan-600",
    benefits: [
      { iconClass: "fa-solid fa-crop", title: "Tự động căn chỉnh", description: "Tự động nhận diện viền giấy, loại bỏ phối cảnh và tăng độ tương phản." },
      { iconClass: "fa-solid fa-font", title: "Nhận dạng chữ viết (OCR)", description: "Chuyển đổi hình ảnh quét thành văn bản có thể sao chép và tìm kiếm được." },
      { iconClass: "fa-solid fa-address-card", title: "Quét danh thiếp", description: "Trích xuất thông tin liên hệ từ danh thiếp và lưu thẳng vào danh bạ." }
    ]
  },
  "ca-nhan-hoa": {
    title: "Cá nhân hóa",
    heroHeadline: "Tùy biến sổ tay theo phong cách của bạn",
    heroDescription: "Không ai giống ai, và không gian làm việc của bạn cũng vậy. Tùy chỉnh màu sắc, giao diện và các công cụ hiển thị.",
    iconClass: "fa-solid fa-palette",
    colorClass: "bg-pink-50 text-pink-600",
    benefits: [
      { iconClass: "fa-solid fa-moon", title: "Giao diện Tối (Dark Mode)", description: "Bảo vệ mắt khi làm việc buổi tối với Dark Mode hiện đại, tinh tế." },
      { iconClass: "fa-solid fa-images", title: "Ảnh bìa & Icon", description: "Trang trí từng ghi chú bằng emoji, biểu tượng tùy chỉnh và cover ảnh động." },
      { iconClass: "fa-solid fa-font", title: "Typography linh hoạt", description: "Lựa chọn font chữ (Serif, Sans-Serif, Mono) phù hợp với cảm hứng viết." }
    ]
  },
  "nhiem-vu": {
    title: "Nhiệm vụ",
    heroHeadline: "Từ ý tưởng đến hành động thực tế",
    heroDescription: "Mọi dự án đều bắt đầu từ một ghi chú. Chuyển đổi các dòng chữ thành hệ thống quản lý Kanban chuyên nghiệp.",
    iconClass: "fa-solid fa-check-double",
    colorClass: "bg-emerald-50 text-emerald-600",
    benefits: [
      { iconClass: "fa-solid fa-table-columns", title: "Chế độ xem Kanban", description: "Kéo thả các công việc qua các cột (To-do, Doing, Done) một cách trực quan." },
      { iconClass: "fa-solid fa-user-plus", title: "Giao việc (Assign)", description: "Chỉ định người chịu trách nhiệm cho từng đầu việc nhỏ trong dự án." },
      { iconClass: "fa-solid fa-bell", title: "Theo dõi tiến độ", description: "Nhận thông báo khi nhiệm vụ gần đến hạn chót (Deadline)." }
    ]
  },
  "lich": {
    title: "Lịch",
    heroHeadline: "Quản lý thời gian trên cùng một ứng dụng",
    heroDescription: "Liên kết ghi chú với thời gian thực. Lên kế hoạch sự kiện, cuộc họp và nhật ký hành trình ngay trong MoreNote.",
    iconClass: "fa-regular fa-calendar",
    colorClass: "bg-red-50 text-red-600",
    benefits: [
      { iconClass: "fa-solid fa-calendar-day", title: "Chế độ xem linh hoạt", description: "Xem lịch theo Ngày, Tuần, Tháng hoặc danh sách sự kiện (Timeline)." },
      { iconClass: "fa-solid fa-link", title: "Đính kèm ghi chú", description: "Mỗi sự kiện trên lịch có thể liên kết trực tiếp tới một tài liệu chuẩn bị họp." },
      { iconClass: "fa-solid fa-rotate", title: "Đồng bộ Google Calendar", description: "Kéo dữ liệu từ Google hoặc Outlook Calendar về một màn hình duy nhất." }
    ]
  },
  "phien-am-ai": {
    title: "Phiên âm AI",
    heroHeadline: "Chuyển giọng nói thành văn bản chính xác",
    heroDescription: "Bạn vừa ghi âm một cuộc phỏng vấn? AI của chúng tôi sẽ chuyển toàn bộ file audio thành văn bản trong tíc tắc với độ chính xác cao.",
    iconClass: "fa-solid fa-ear-listen",
    colorClass: "bg-blue-50 text-blue-600",
    benefits: [
      { iconClass: "fa-solid fa-microphone-lines", title: "Ghi âm trực tiếp", description: "Vừa nói vừa nhìn thấy văn bản được gõ ra theo thời gian thực." },
      { iconClass: "fa-solid fa-users-rays", title: "Nhận diện nhiều người nói", description: "Tự động phân biệt và đánh dấu giọng nói của các diễn giả khác nhau." },
      { iconClass: "fa-solid fa-language", title: "Đa ngôn ngữ", description: "Hỗ trợ phiên âm cho tiếng Việt, tiếng Anh và hàng chục ngôn ngữ toàn cầu." }
    ]
  },
  "viet-lai-ai": {
    title: "Viết lại AI",
    heroHeadline: "Trau chuốt câu chữ như một chuyên gia",
    heroDescription: "Chỉ cần viết nháp, AI sẽ giúp bạn cấu trúc lại đoạn văn để trở nên chuyên nghiệp, thuyết phục hoặc ngắn gọn hơn.",
    iconClass: "fa-solid fa-pen-nib",
    colorClass: "bg-purple-50 text-purple-600",
    benefits: [
      { iconClass: "fa-solid fa-briefcase", title: "Văn phong Chuyên nghiệp", description: "Biến một câu phàn nàn thành một email gửi đối tác lịch sự, trang trọng." },
      { iconClass: "fa-solid fa-scissors", title: "Làm ngắn gọn", description: "Cắt bỏ những từ ngữ dư thừa, đi thẳng vào vấn đề." },
      { iconClass: "fa-solid fa-face-smile", title: "Điều chỉnh Tone giọng", description: "Lựa chọn các phong cách: Hài hước, thân thiện, quyết đoán, v.v." }
    ]
  },
  "chuyen-van-ban-thanh-giong-noi-bang-ai": {
    title: "Chuyển văn bản thành giọng nói bằng AI",
    heroHeadline: "Để tài liệu tự cất tiếng nói",
    heroDescription: "Giảm mỏi mắt bằng cách 'nghe' tài liệu thay vì 'đọc'. Giọng đọc AI tự nhiên như người thật.",
    iconClass: "fa-solid fa-volume-high",
    colorClass: "bg-indigo-50 text-indigo-600",
    benefits: [
      { iconClass: "fa-solid fa-headphones", title: "Giọng đọc tự nhiên", description: "Sử dụng công nghệ Neural TTS mang lại ngữ điệu cảm xúc, ngắt nghỉ hợp lý." },
      { iconClass: "fa-solid fa-gauge-high", title: "Tùy chỉnh tốc độ", description: "Nghe nhanh (1.5x, 2x) để tiết kiệm thời gian tiếp thu kiến thức." },
      { iconClass: "fa-solid fa-download", title: "Xuất file âm thanh", description: "Tải xuống dưới dạng MP3 để nghe trên xe hoặc khi đang tập thể dục." }
    ]
  },
  "nguoi-ghi-chep-cuoc-hop-ai": {
    title: "Người ghi chép cuộc họp AI",
    heroHeadline: "Thư ký ảo cho mọi cuộc họp",
    heroDescription: "Tham gia các cuộc họp Zoom, Meet hay Teams, AI sẽ tự động ghi chép biên bản (Meeting Minutes) và tóm tắt những quyết định quan trọng.",
    iconClass: "fa-solid fa-user-tie",
    colorClass: "bg-teal-50 text-teal-600",
    benefits: [
      { iconClass: "fa-solid fa-file-signature", title: "Tóm tắt cuộc họp", description: "Tự động phân loại: Tóm tắt, Quyết định được thông qua, Điểm cần làm rõ." },
      { iconClass: "fa-solid fa-clipboard-check", title: "Trích xuất Action Items", description: "Tự động tạo danh sách công việc (To-do) gán cho từng người sau cuộc họp." },
      { iconClass: "fa-solid fa-robot", title: "Tích hợp Bot", description: "Mời bot vào cuộc họp online để nó tự động tham dự và ghi âm." }
    ]
  },
  "bieu-do-ai": {
    title: "Biểu đồ AI",
    heroHeadline: "Vẽ sơ đồ tư duy bằng câu lệnh",
    heroDescription: "Bạn chỉ cần gõ ý tưởng, AI sẽ tự động sinh ra các sơ đồ tư duy (Mindmap), lưu đồ (Flowchart) trực quan tuyệt đẹp.",
    iconClass: "fa-solid fa-diagram-project",
    colorClass: "bg-cyan-50 text-cyan-600",
    benefits: [
      { iconClass: "fa-solid fa-brain", title: "Mindmap tự động", description: "Biến một bài viết dài thành cấu trúc cây tư duy ngắn gọn." },
      { iconClass: "fa-solid fa-code", title: "Hỗ trợ Mermaid", description: "Sinh code MermaidJS để tạo các Sequence, Gantt chart kỹ thuật." },
      { iconClass: "fa-solid fa-pen-ruler", title: "Tùy chỉnh dễ dàng", description: "Thoải mái kéo thả, đổi màu sắc các khối (nodes) sau khi AI tạo." }
    ]
  },
  "may-do-ai": {
    title: "Máy dò AI",
    heroHeadline: "Kiểm tra tính chân thực của văn bản",
    heroDescription: "Xác minh xem một tài liệu, bài luận hay email được viết bởi con người hay được sinh ra bởi các công cụ AI khác.",
    iconClass: "fa-solid fa-radar",
    colorClass: "bg-rose-50 text-rose-600",
    benefits: [
      { iconClass: "fa-solid fa-percent", title: "Chấm điểm AI", description: "Đưa ra tỷ lệ phần trăm văn bản có khả năng được tạo bởi máy." },
      { iconClass: "fa-solid fa-highlighter", title: "Đánh dấu đoạn đáng ngờ", description: "Tô sáng (Highlight) các câu văn có cấu trúc máy móc, thiếu tự nhiên." },
      { iconClass: "fa-solid fa-shield-halved", title: "Dành cho Giáo dục", description: "Công cụ đắc lực cho giáo viên trong việc kiểm tra đạo văn và AI." }
    ]
  },
  "trinh-chinh-sua-pdf": {
    title: "Trình chỉnh sửa PDF",
    heroHeadline: "Thao tác trên PDF nhanh gọn, mượt mà",
    heroDescription: "Ký tên, gộp trang, điền form hoặc thêm ghi chú trực tiếp lên các tệp PDF mà không cần phần mềm bên thứ 3.",
    iconClass: "fa-solid fa-file-pdf",
    colorClass: "bg-red-50 text-red-600",
    benefits: [
      { iconClass: "fa-solid fa-signature", title: "Chữ ký điện tử", description: "Vẽ hoặc tải lên chữ ký cá nhân để ký hợp đồng số nhanh chóng." },
      { iconClass: "fa-solid fa-note-sticky", title: "Thêm Sticky Notes", description: "Gắn các bình luận, giải thích lên bất kỳ vị trí nào trên tài liệu." },
      { iconClass: "fa-solid fa-object-ungroup", title: "Tách & Gộp trang", description: "Sắp xếp lại thứ tự trang, xóa trang thừa hoặc gộp nhiều file PDF làm một." }
    ]
  },
  "trinh-chuyen-doi-pdf": {
    title: "Trình chuyển đổi PDF",
    heroHeadline: "Chuyển đổi định dạng không biên giới",
    heroDescription: "Biến file PDF thành tài liệu Word, Excel, hình ảnh hoặc nhập trực tiếp văn bản từ PDF vào sổ tay MoreNote của bạn.",
    iconClass: "fa-solid fa-right-left",
    colorClass: "bg-orange-50 text-orange-600",
    benefits: [
      { iconClass: "fa-solid fa-file-word", title: "PDF sang Word", description: "Giữ nguyên cấu trúc, font chữ và hình ảnh khi chuyển sang MS Word." },
      { iconClass: "fa-solid fa-file-image", title: "PDF sang JPG/PNG", description: "Trích xuất từng trang PDF thành các tệp hình ảnh sắc nét." },
      { iconClass: "fa-solid fa-file-import", title: "Import vào MoreNote", description: "Chuyển đổi tức thì nội dung PDF thành khối văn bản (Blocks) có thể chỉnh sửa." }
    ]
  },
  "so-tay-truc-tuyen": {
    title: "Sổ tay trực tuyến",
    heroHeadline: "Gắn kết tri thức mọi lúc, mọi nơi",
    heroDescription: "Lưu giữ an toàn trên đám mây, Sổ tay trực tuyến của MoreNote là trung tâm kiến thức kỹ thuật số đồng hành suốt đời cùng bạn.",
    iconClass: "fa-solid fa-book",
    colorClass: "bg-emerald-50 text-emerald-600",
    benefits: [
      { iconClass: "fa-solid fa-shield-cat", title: "Bảo vệ riêng tư", description: "Dữ liệu được mã hóa hai chiều. Chỉ bạn mới có chìa khóa truy cập (E2EE)." },
      { iconClass: "fa-solid fa-clock-rotate-left", title: "Auto-save", description: "Không bao giờ lo mất dữ liệu, mọi phím bạn gõ đều được lưu liên tục." },
      { iconClass: "fa-solid fa-laptop-code", title: "Ứng dụng Native", description: "Cài đặt trên Windows, macOS, iOS và Android để có tốc độ mượt mà nhất." }
    ]
  }
};
