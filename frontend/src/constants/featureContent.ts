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
    heroDescription: "Nắm bắt luồng suy nghĩ của bạn với trình soạn thảo văn bản siêu việt. MoreNote xóa bỏ mọi rào cản kỹ thuật, mang lại cho bạn không gian viết lách thuần khiết nhất. Bạn chỉ việc sáng tạo, chúng tôi lo phần còn lại. Mọi thao tác gõ phím đều được đồng bộ hóa lập tức trên các nền tảng.",
    heroImageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=1200",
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
        description: "Giao diện tối giản loại bỏ mọi sự phân tâm, đưa bạn vào trạng thái 'Flow' tập trung sâu. Tính năng tự động lưu (auto-save) chạy ngầm đảm bảo bạn không bao giờ mất đi dù chỉ một dấu phẩy. Hỗ trợ đầy đủ hệ thống phím tắt đa dạng để bạn không cần rời tay khỏi bàn phím khi soạn thảo.",
        imagePosition: "right",
        iconClass: "fa-solid fa-keyboard",
        imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Định dạng nâng cao với Slash Menu",
        description: "Chỉ cần gõ '/' để mở ra một menu quyền năng. Bạn có thể chèn heading, checkbox, code block đa ngôn ngữ, nhúng video YouTube, hình ảnh, hoặc thiết lập bảng tính chỉ trong 1 giây mà không cần dùng đến chuột. Mọi thứ được thiết kế tinh giản để theo kịp tốc độ suy nghĩ của bạn.",
        imagePosition: "left",
        iconClass: "fa-solid fa-bolt-lightning",
        imageUrl: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800"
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
    heroDescription: "Tạm biệt mớ bòng bong tài liệu không lối thoát. Khung làm việc linh hoạt của MoreNote cho phép bạn tùy ý cấu trúc lại mọi thứ từ một ghi chú đơn giản đến toàn bộ tài liệu của cả một tập đoàn.",
    heroImageUrl: "https://images.unsplash.com/photo-1507925922849-cbe9c00b73c9?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-sitemap",
    colorClass: "bg-purple-50 text-purple-600",
    benefits: [
      { iconClass: "fa-solid fa-folder-tree", title: "Thư mục lồng nhau", description: "Tổ chức không giới hạn số tầng thư mục, linh hoạt theo luồng công việc." },
      { iconClass: "fa-solid fa-tags", title: "Hệ thống Tag thông minh", description: "Gắn thẻ màu sắc để phân loại và truy xuất thông tin chéo dễ dàng." },
      { iconClass: "fa-solid fa-link", title: "Backlinks", description: "Kết nối các ghi chú liên quan với nhau để tạo ra mạng lưới kiến thức." }
    ],
    detailedSections: [
      {
        title: "Cấu trúc linh hoạt không giới hạn",
        description: "Bất kể bạn đang quản lý 10 hay 10,000 tài liệu, hệ thống cây thư mục (Nested folders) giúp bạn phân tầng kiến thức chuẩn xác. Bạn có thể kéo và thả để di chuyển hàng ngàn trang tài liệu vào các không gian làm việc mới chỉ trong chớp mắt mà không lo đứt gãy liên kết.",
        imagePosition: "left",
        iconClass: "fa-solid fa-layer-group",
        imageUrl: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Bộ não thứ hai (Second Brain)",
        description: "Đừng cố nhớ mọi thứ. Tính năng Mạng lưới tri thức (Knowledge Graph) liên kết chéo (Backlinks) tự động hiển thị mối quan hệ giữa các tài liệu rời rạc. Càng nạp nhiều dữ liệu, mạng lưới của bạn càng trở nên thông minh, tạo ra những ý tưởng đột phá từ sự liên kết bất ngờ.",
        imagePosition: "right",
        iconClass: "fa-solid fa-diagram-project",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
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
    heroImageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-people-group",
    colorClass: "bg-orange-50 text-orange-600",
    benefits: [
      { iconClass: "fa-solid fa-house-user", title: "Teamspaces", description: "Không gian làm việc riêng cho từng phòng ban, dự án với quyền truy cập độc lập." },
      { iconClass: "fa-solid fa-comments", title: "Bình luận & Thảo luận", description: "Trao đổi ý kiến trực tiếp trên từng đoạn văn bản, mention đồng nghiệp dễ dàng." },
      { iconClass: "fa-solid fa-shield-halved", title: "Bảo mật & Quyền hạn", description: "Phân quyền chi tiết (Viewer, Commenter, Editor) cho từng thành viên." }
    ],
    detailedSections: [
      {
        title: "Tạo không gian số chung",
        description: "Xóa tan nỗi lo 'File báo cáo quý trước ai đang giữ?'. Tạo một Wiki nội bộ cực mạnh, nơi mọi tài liệu, quy trình và văn hóa công ty được lưu trữ ngăn nắp, giúp nhân sự mới (onboarding) làm quen công việc nhanh chóng.",
        imagePosition: "right",
        iconClass: "fa-solid fa-folder-open",
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "tinh-nang-ai": {
    title: "Tính năng AI",
    heroHeadline: "Viết mượt mà hơn với Trợ lý AI thế hệ mới",
    heroDescription: "Bạn đang gặp bế tắc trong việc viết lách? AI của MoreNote không chỉ hiểu ý bạn, mà còn biến ý tưởng thô thành câu chữ chau chuốt, chuyên nghiệp. Viết nhanh hơn x10 lần mà vẫn giữ nguyên phong cách cá nhân của bạn.",
    heroImageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-wand-magic-sparkles",
    colorClass: "bg-fuchsia-50 text-fuchsia-600",
    benefits: [
      { iconClass: "fa-solid fa-pen-to-square", title: "Tự động viết tiếp", description: "Bí ý tưởng? Trợ lý AI sẽ gợi ý và viết tiếp đoạn văn bạn đang bỏ dở." },
      { iconClass: "fa-solid fa-compress", title: "Tóm tắt thông minh", description: "Đọc tài liệu dài hàng chục trang và trích xuất ý chính chỉ trong 1 click." },
      { iconClass: "fa-solid fa-language", title: "Dịch thuật tức thì", description: "Dịch tài liệu sang hơn 50 ngôn ngữ mà không làm mất định dạng." }
    ],
    detailedSections: [
      {
        title: "Phá vỡ giới hạn sáng tạo (Brainstorming)",
        description: "Khi đối mặt với một trang giấy trắng trống rỗng, hãy để AI tạo dàn ý chi tiết, đề xuất 10 tiêu đề bài viết hấp dẫn, hoặc lập bảng phân tích SWOT cho ý tưởng khởi nghiệp của bạn. Hàng trăm bộ công cụ Prompt (Câu lệnh) có sẵn giúp bạn khai thác triệt để sức mạnh của AI.",
        imagePosition: "right",
        iconClass: "fa-solid fa-brain",
        imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Trau chuốt câu từ chuẩn mực",
        description: "Bôi đen một đoạn văn và yêu cầu AI làm lại nó. Không chỉ bắt lỗi chính tả ngữ pháp, AI còn giúp bạn viết lại theo các tông giọng khác nhau: biến một đoạn nháp cộc lốc thành email lịch sự gửi khách hàng, hay một status hài hước để đăng tải lên Facebook.",
        imagePosition: "left",
        iconClass: "fa-solid fa-highlighter",
        imageUrl: "https://images.unsplash.com/photo-1587614313085-5da51cebd8ac?auto=format&fit=crop&q=80&w=800"
      }
    ],
    faq: [
      { question: "Tính năng AI có hỗ trợ Tiếng Việt tốt không?", answer: "Hệ thống AI của chúng tôi được huấn luyện đặc biệt trên lượng dữ liệu Tiếng Việt khổng lồ, đảm bảo câu văn mượt mà, đúng ngữ pháp và ngữ cảnh văn hóa." },
      { question: "Dữ liệu của tôi có bị dùng để huấn luyện AI không?", answer: "Tuyệt đối không. Quyền riêng tư của bạn là ưu tiên số 1. Dữ liệu tài liệu của bạn không bao giờ được gửi lại để huấn luyện mô hình AI học máy." }
    ]
  },
  "su-hop-tac": {
    title: "Sự hợp tác",
    heroHeadline: "Làm việc cùng nhau, không giới hạn khoảng cách",
    heroDescription: "Biến các tài liệu tĩnh thành không gian làm việc sống động. MoreNote cho phép hàng chục người cùng lúc chỉnh sửa, thảo luận và ra quyết định trên cùng một trang tài liệu theo thời gian thực (real-time).",
    heroImageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-handshake",
    colorClass: "bg-indigo-50 text-indigo-600",
    benefits: [
      { iconClass: "fa-solid fa-user-group", title: "Đồng chỉnh sửa (Co-edit)", description: "Nhiều người truy cập và chỉnh sửa ghi chú không lo xung đột dữ liệu." },
      { iconClass: "fa-solid fa-clock-rotate-left", title: "Lịch sử phiên bản", description: "Xem lại ai đã thay đổi gì, vào lúc nào và khôi phục lại dễ dàng." },
      { iconClass: "fa-solid fa-share-nodes", title: "Chia sẻ liên kết", description: "Xuất bản ghi chú thành một trang web công khai chỉ bằng một click." }
    ],
    detailedSections: [
      {
        title: "Tương tác mượt mà như đang ngồi cạnh nhau",
        description: "Theo dõi con trỏ chuột của đồng nghiệp di chuyển trên màn hình theo thời gian thực. Tính năng tự động khóa khối văn bản (block-locking) đảm bảo bạn không bao giờ vô tình ghi đè lên nội dung của người khác, ngay cả khi có 50 người cùng chỉnh sửa một bảng tính.",
        imagePosition: "right",
        iconClass: "fa-solid fa-people-arrows",
        imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Thảo luận tập trung, không trôi tin nhắn",
        description: "Quên đi việc copy-paste nội dung qua Zalo hay Slack để bàn luận. Bạn có thể bôi đen một câu văn bất kỳ, @mention đồng nghiệp và để lại bình luận (Comment) ngay tại chỗ. Mọi luồng thảo luận được gắn chặt với bối cảnh, giúp đưa ra quyết định nhanh chóng.",
        imagePosition: "left",
        iconClass: "fa-solid fa-comments",
        imageUrl: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
      }
    ],
    testimonial: {
      quote: "Tính năng cộng tác thời gian thực của MoreNote đã xóa bỏ hoàn toàn rào cản địa lý cho đội ngũ 30 người của chúng tôi trải dài từ Bắc chí Nam.",
      author: "Hoàng Minh",
      role: "Project Manager"
    },
    faq: [
      { question: "Người được chia sẻ tài liệu có cần phải có tài khoản MoreNote không?", answer: "Không. Bạn có thể gửi một đường link 'Public View', bất kỳ ai có link đều có thể đọc tài liệu mà không cần đăng nhập." },
      { question: "Làm sao để biết ai đã sửa đoạn văn bản nào?", answer: "MoreNote tự động lưu lại lịch sử thay đổi (Version History) từng phút. Bạn có thể xem chi tiết từng người dùng, màu sắc hiển thị khác nhau cho những phần họ đã thêm hoặc xóa." }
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
    heroImageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-magnifying-glass",
    colorClass: "bg-rose-50 text-rose-600",
    benefits: [
      { iconClass: "fa-solid fa-filter", title: "Bộ lọc mạnh mẽ", description: "Tìm kiếm theo ngày tạo, người chỉnh sửa, loại tài liệu và thẻ tags." },
      { iconClass: "fa-solid fa-magnifying-glass-plus", title: "Tìm trong tệp đính kèm", description: "Quét nội dung bên trong file PDF, hình ảnh (OCR) và file văn phòng." },
      { iconClass: "fa-solid fa-bolt", title: "Điều hướng nhanh", description: "Sử dụng phím tắt (Ctrl+P / Cmd+P) để nhảy nhanh đến ghi chú bất kỳ." }
    ],
    detailedSections: [
      {
        title: "Tìm kiếm thần tốc (Omni Search)",
        description: "Bất kể bạn có 10,000 ghi chú, tốc độ tìm kiếm luôn ở mức mili-giây. Thuật toán tìm kiếm thông minh hiểu được cả lỗi chính tả (fuzzy search) và ưu tiên hiển thị các tài liệu bạn hay mở nhất.",
        imagePosition: "right",
        iconClass: "fa-solid fa-bolt-lightning",
        imageUrl: "https://images.unsplash.com/photo-1512758117926-571de403e04e?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "quet-tai-lieu": {
    title: "Quét tài liệu",
    heroHeadline: "Số hóa giấy tờ của bạn bằng Camera",
    heroDescription: "Sử dụng ứng dụng MoreNote trên di động để chụp lại hóa đơn, danh thiếp, bảng trắng và chuyển chúng thành tài liệu số.",
    heroImageUrl: "https://images.unsplash.com/photo-1588534440049-74d1a6e9bbdf?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-expand",
    colorClass: "bg-cyan-50 text-cyan-600",
    benefits: [
      { iconClass: "fa-solid fa-crop", title: "Tự động căn chỉnh", description: "Tự động nhận diện viền giấy, loại bỏ phối cảnh và tăng độ tương phản." },
      { iconClass: "fa-solid fa-font", title: "Nhận dạng chữ viết (OCR)", description: "Chuyển đổi hình ảnh quét thành văn bản có thể sao chép và tìm kiếm được." },
      { iconClass: "fa-solid fa-address-card", title: "Quét danh thiếp", description: "Trích xuất thông tin liên hệ từ danh thiếp và lưu thẳng vào danh bạ." }
    ],
    detailedSections: [
      {
        title: "Nhận diện chữ viết tay",
        description: "Không chỉ nhận diện chữ in trên sách báo, công nghệ AI OCR của chúng tôi có khả năng đọc hiểu chữ viết tay trên sổ tay, bảng trắng và chuyển đổi thành văn bản kỹ thuật số chỉ trong vài giây.",
        imagePosition: "left",
        iconClass: "fa-solid fa-pen-fancy",
        imageUrl: "https://images.unsplash.com/photo-1544411047-c45ba8ba0c8d?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "ca-nhan-hoa": {
    title: "Cá nhân hóa",
    heroHeadline: "Tùy biến sổ tay theo phong cách của bạn",
    heroDescription: "Không ai giống ai, và không gian làm việc của bạn cũng vậy. Tùy chỉnh màu sắc, giao diện và các công cụ hiển thị.",
    heroImageUrl: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-palette",
    colorClass: "bg-pink-50 text-pink-600",
    benefits: [
      { iconClass: "fa-solid fa-moon", title: "Giao diện Tối (Dark Mode)", description: "Bảo vệ mắt khi làm việc buổi tối với Dark Mode hiện đại, tinh tế." },
      { iconClass: "fa-solid fa-images", title: "Ảnh bìa & Icon", description: "Trang trí từng ghi chú bằng emoji, biểu tượng tùy chỉnh và cover ảnh động." },
      { iconClass: "fa-solid fa-font", title: "Typography linh hoạt", description: "Lựa chọn font chữ (Serif, Sans-Serif, Mono) phù hợp với cảm hứng viết." }
    ],
    detailedSections: [
      {
        title: "Tự tạo không gian khơi nguồn cảm hứng",
        description: "Chọn từ thư viện hàng trăm ảnh bìa chất lượng cao hoặc tải lên hình ảnh cá nhân của bạn. Thay đổi màu sắc các khối văn bản để làm nổi bật thông tin quan trọng. Sổ tay của bạn, quy tắc của bạn.",
        imagePosition: "right",
        iconClass: "fa-solid fa-wand-magic-sparkles",
        imageUrl: "https://images.unsplash.com/photo-1507238692062-810f1c6d0cc8?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "nhiem-vu": {
    title: "Nhiệm vụ",
    heroHeadline: "Từ ý tưởng đến hành động thực tế",
    heroDescription: "Mọi dự án đều bắt đầu từ một ghi chú. Chuyển đổi các dòng chữ thành hệ thống quản lý Kanban chuyên nghiệp.",
    heroImageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-check-double",
    colorClass: "bg-emerald-50 text-emerald-600",
    benefits: [
      { iconClass: "fa-solid fa-table-columns", title: "Chế độ xem Kanban", description: "Kéo thả các công việc qua các cột (To-do, Doing, Done) một cách trực quan." },
      { iconClass: "fa-solid fa-user-plus", title: "Giao việc (Assign)", description: "Chỉ định người chịu trách nhiệm cho từng đầu việc nhỏ trong dự án." },
      { iconClass: "fa-solid fa-bell", title: "Theo dõi tiến độ", description: "Nhận thông báo khi nhiệm vụ gần đến hạn chót (Deadline)." }
    ],
    detailedSections: [
      {
        title: "Hiển thị công việc tập trung",
        description: "Đừng để các công việc nằm rải rác ở hàng chục ghi chú khác nhau. Tính năng 'My Tasks' tự động thu gom mọi tác vụ được giao cho bạn trên toàn bộ hệ thống về một màn hình duy nhất.",
        imagePosition: "left",
        iconClass: "fa-solid fa-list-check",
        imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "lich": {
    title: "Lịch",
    heroHeadline: "Quản lý thời gian và tài liệu trên cùng một màn hình",
    heroDescription: "Sự kết hợp hoàn hảo giữa Calendar và Note-taking. Liên kết trực tiếp ghi chú chuẩn bị họp với sự kiện thời gian thực, giúp bạn luôn chủ động trong mọi lịch trình.",
    heroImageUrl: "https://images.unsplash.com/photo-1506784926709-22f1ec395907?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-regular fa-calendar",
    colorClass: "bg-red-50 text-red-600",
    benefits: [
      { iconClass: "fa-solid fa-calendar-day", title: "Chế độ xem linh hoạt", description: "Xem lịch theo Ngày, Tuần, Tháng hoặc danh sách sự kiện (Timeline)." },
      { iconClass: "fa-solid fa-link", title: "Đính kèm ghi chú", description: "Liên kết trực tiếp sự kiện với tài liệu họp mặt hoặc kịch bản thuyết trình." },
      { iconClass: "fa-solid fa-rotate", title: "Đồng bộ đa chiều", description: "Kéo dữ liệu từ Google hoặc Outlook Calendar về một giao diện duy nhất." }
    ],
    detailedSections: [
      {
        title: "Tạm biệt nỗi lo quên tài liệu trước giờ G",
        description: "Bạn có một cuộc họp quan trọng lúc 3 giờ chiều? Thông thường bạn phải mở Lịch để xem giờ, rồi vào Email/Drive để tìm lại file báo cáo. Giờ đây, chỉ cần click vào sự kiện trên Lịch MoreNote, toàn bộ ghi chú (Meeting minutes, báo cáo PDF, danh sách công việc) đều hiện ra trong một trang duy nhất.",
        imagePosition: "right",
        iconClass: "fa-solid fa-file-invoice",
        imageUrl: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Daily Journal - Nhật ký hàng ngày",
        description: "Biến cuốn lịch khô khan thành nhật ký cá nhân đầy cảm hứng. Chế độ Daily Note sẽ tự động tạo một trang trắng mỗi ngày mới, gắn sẵn ngày tháng. Rất hoàn hảo để bạn thực hành Morning Pages, ghi chép nhanh suy nghĩ, hay theo dõi thói quen (Habit Tracker).",
        imagePosition: "left",
        iconClass: "fa-solid fa-book-journal-whills",
        imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "phien-am-ai": {
    title: "Phiên âm AI",
    heroHeadline: "Chuyển giọng nói thành văn bản chính xác",
    heroDescription: "Bạn vừa ghi âm một cuộc phỏng vấn? AI của chúng tôi sẽ chuyển toàn bộ file audio thành văn bản trong tíc tắc với độ chính xác cao.",
    heroImageUrl: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-ear-listen",
    colorClass: "bg-blue-50 text-blue-600",
    benefits: [
      { iconClass: "fa-solid fa-microphone-lines", title: "Ghi âm trực tiếp", description: "Vừa nói vừa nhìn thấy văn bản được gõ ra theo thời gian thực." },
      { iconClass: "fa-solid fa-users-rays", title: "Nhận diện nhiều người nói", description: "Tự động phân biệt và đánh dấu giọng nói của các diễn giả khác nhau." },
      { iconClass: "fa-solid fa-language", title: "Đa ngôn ngữ", description: "Hỗ trợ phiên âm cho tiếng Việt, tiếng Anh và hàng chục ngôn ngữ toàn cầu." }
    ],
    detailedSections: [
      {
        title: "Xử lý âm thanh thông minh",
        description: "Không còn phải chật vật tua đi tua lại các đoạn ghi âm mờ. Thuật toán lọc nhiễu tự động sẽ làm rõ lời nói, tách bạch giọng từng người (Speaker Diarization) kể cả khi mọi người đang tranh luận sôi nổi.",
        imagePosition: "right",
        iconClass: "fa-solid fa-waveform",
        imageUrl: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "viet-lai-ai": {
    title: "Viết lại AI",
    heroHeadline: "Trau chuốt câu chữ như một chuyên gia",
    heroDescription: "Chỉ cần viết nháp, AI sẽ giúp bạn cấu trúc lại đoạn văn để trở nên chuyên nghiệp, thuyết phục hoặc ngắn gọn hơn.",
    heroImageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead27d8?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-pen-nib",
    colorClass: "bg-purple-50 text-purple-600",
    benefits: [
      { iconClass: "fa-solid fa-briefcase", title: "Văn phong Chuyên nghiệp", description: "Biến một câu phàn nàn thành một email gửi đối tác lịch sự, trang trọng." },
      { iconClass: "fa-solid fa-scissors", title: "Làm ngắn gọn", description: "Cắt bỏ những từ ngữ dư thừa, đi thẳng vào vấn đề." },
      { iconClass: "fa-solid fa-face-smile", title: "Điều chỉnh Tone giọng", description: "Lựa chọn các phong cách: Hài hước, thân thiện, quyết đoán, v.v." }
    ],
    detailedSections: [
      {
        title: "Tự động phát hiện văn cảnh",
        description: "Hệ thống AI không chỉ thay đổi từ vựng mà còn thay đổi cả cấu trúc câu dựa trên đối tượng mà bạn đang hướng tới. Viết một email cho sếp sẽ khác hoàn toàn với tin nhắn gửi đồng nghiệp.",
        imagePosition: "left",
        iconClass: "fa-solid fa-wand-sparkles",
        imageUrl: "https://images.unsplash.com/photo-1587614313085-5da51cebd8ac?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "chuyen-van-ban-thanh-giong-noi-bang-ai": {
    title: "Chuyển văn bản thành giọng nói bằng AI",
    heroHeadline: "Để tài liệu tự cất tiếng nói",
    heroDescription: "Giảm mỏi mắt bằng cách 'nghe' tài liệu thay vì 'đọc'. Giọng đọc AI tự nhiên như người thật.",
    heroImageUrl: "https://images.unsplash.com/photo-1528696892704-5e1122852276?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-volume-high",
    colorClass: "bg-indigo-50 text-indigo-600",
    benefits: [
      { iconClass: "fa-solid fa-headphones", title: "Giọng đọc tự nhiên", description: "Sử dụng công nghệ Neural TTS mang lại ngữ điệu cảm xúc, ngắt nghỉ hợp lý." },
      { iconClass: "fa-solid fa-gauge-high", title: "Tùy chỉnh tốc độ", description: "Nghe nhanh (1.5x, 2x) để tiết kiệm thời gian tiếp thu kiến thức." },
      { iconClass: "fa-solid fa-download", title: "Xuất file âm thanh", description: "Tải xuống dưới dạng MP3 để nghe trên xe hoặc khi đang tập thể dục." }
    ],
    detailedSections: [
      {
        title: "Nghe tài liệu như Podcast",
        description: "Lựa chọn hàng chục giọng đọc (Nam/Nữ, Miền Bắc/Nam) cực kỳ truyền cảm. Rất thích hợp để bạn tiêu thụ nội dung (các bài báo dài, tài liệu học thuật) khi đang lái xe hoặc làm việc nhà.",
        imagePosition: "right",
        iconClass: "fa-solid fa-podcast",
        imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "nguoi-ghi-chep-cuoc-hop-ai": {
    title: "Người ghi chép cuộc họp AI",
    heroHeadline: "Thư ký ảo cho mọi cuộc họp",
    heroDescription: "Tham gia các cuộc họp Zoom, Meet hay Teams, AI sẽ tự động ghi chép biên bản (Meeting Minutes) và tóm tắt những quyết định quan trọng.",
    heroImageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-user-tie",
    colorClass: "bg-teal-50 text-teal-600",
    benefits: [
      { iconClass: "fa-solid fa-file-signature", title: "Tóm tắt cuộc họp", description: "Tự động phân loại: Tóm tắt, Quyết định được thông qua, Điểm cần làm rõ." },
      { iconClass: "fa-solid fa-clipboard-check", title: "Trích xuất Action Items", description: "Tự động tạo danh sách công việc (To-do) gán cho từng người sau cuộc họp." },
      { iconClass: "fa-solid fa-robot", title: "Tích hợp Bot", description: "Mời bot vào cuộc họp online để nó tự động tham dự và ghi âm." }
    ],
    detailedSections: [
      {
        title: "Tự động trích xuất hành động (Action items)",
        description: "Điều đáng sợ nhất của một cuộc họp là sự lãng quên sau khi kết thúc. AI của chúng tôi sẽ tự động phân tích ngữ cảnh, phát hiện lời hứa hẹn và gán đầu việc (Task) cho đích danh từng cá nhân tham gia.",
        imagePosition: "left",
        iconClass: "fa-solid fa-list-check",
        imageUrl: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "bieu-do-ai": {
    title: "Biểu đồ AI",
    heroHeadline: "Vẽ sơ đồ tư duy bằng câu lệnh",
    heroDescription: "Bạn chỉ cần gõ ý tưởng, AI sẽ tự động sinh ra các sơ đồ tư duy (Mindmap), lưu đồ (Flowchart) trực quan tuyệt đẹp.",
    heroImageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-diagram-project",
    colorClass: "bg-cyan-50 text-cyan-600",
    benefits: [
      { iconClass: "fa-solid fa-brain", title: "Mindmap tự động", description: "Biến một bài viết dài thành cấu trúc cây tư duy ngắn gọn." },
      { iconClass: "fa-solid fa-code", title: "Hỗ trợ Mermaid", description: "Sinh code MermaidJS để tạo các Sequence, Gantt chart kỹ thuật." },
      { iconClass: "fa-solid fa-pen-ruler", title: "Tùy chỉnh dễ dàng", description: "Thoải mái kéo thả, đổi màu sắc các khối (nodes) sau khi AI tạo." }
    ],
    detailedSections: [
      {
        title: "Biến văn bản thành hình ảnh đồ họa",
        description: "Đôi khi hàng nghìn từ ngữ lại không dễ hiểu bằng một biểu đồ. Chỉ cần bôi đen một tài liệu phân tích rắc rối và yêu cầu AI vẽ lại nó thành Lưu đồ (Flowchart) hoặc Biểu đồ quan hệ. Tốc độ sinh ảnh chỉ tính bằng giây.",
        imagePosition: "right",
        iconClass: "fa-solid fa-chart-pie",
        imageUrl: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "may-do-ai": {
    title: "Máy dò AI",
    heroHeadline: "Kiểm tra tính chân thực của văn bản",
    heroDescription: "Xác minh xem một tài liệu, bài luận hay email được viết bởi con người hay được sinh ra bởi các công cụ AI khác.",
    heroImageUrl: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-radar",
    colorClass: "bg-rose-50 text-rose-600",
    benefits: [
      { iconClass: "fa-solid fa-percent", title: "Chấm điểm AI", description: "Đưa ra tỷ lệ phần trăm văn bản có khả năng được tạo bởi máy." },
      { iconClass: "fa-solid fa-highlighter", title: "Đánh dấu đoạn đáng ngờ", description: "Tô sáng (Highlight) các câu văn có cấu trúc máy móc, thiếu tự nhiên." },
      { iconClass: "fa-solid fa-shield-halved", title: "Dành cho Giáo dục", description: "Công cụ đắc lực cho giáo viên trong việc kiểm tra đạo văn và AI." }
    ],
    detailedSections: [
      {
        title: "Công cụ minh bạch số",
        description: "Nhờ vào mạng nơ-ron phân tích độ phức tạp ngôn từ (Perplexity) và độ ngẫu nhiên, hệ thống máy dò có thể nhận diện với độ chính xác lên tới 98% đối với các nội dung sinh ra từ ChatGPT hay Claude, bảo vệ tính toàn vẹn của tác phẩm.",
        imagePosition: "left",
        iconClass: "fa-solid fa-magnifying-glass",
        imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "trinh-chinh-sua-pdf": {
    title: "Trình chỉnh sửa PDF",
    heroHeadline: "Thao tác trên PDF nhanh gọn, mượt mà",
    heroDescription: "Ký tên, gộp trang, điền form hoặc thêm ghi chú trực tiếp lên các tệp PDF mà không cần phần mềm bên thứ 3.",
    heroImageUrl: "https://images.unsplash.com/photo-1618044733300-9472054094ee?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-file-pdf",
    colorClass: "bg-red-50 text-red-600",
    benefits: [
      { iconClass: "fa-solid fa-signature", title: "Chữ ký điện tử", description: "Vẽ hoặc tải lên chữ ký cá nhân để ký hợp đồng số nhanh chóng." },
      { iconClass: "fa-solid fa-note-sticky", title: "Thêm Sticky Notes", description: "Gắn các bình luận, giải thích lên bất kỳ vị trí nào trên tài liệu." },
      { iconClass: "fa-solid fa-object-ungroup", title: "Tách & Gộp trang", description: "Sắp xếp lại thứ tự trang, xóa trang thừa hoặc gộp nhiều file PDF làm một." }
    ],
    detailedSections: [
      {
        title: "Chữ ký số và Điền form biểu mẫu",
        description: "Nhận được một hợp đồng PDF? Đừng in ra. Bạn chỉ cần mở nó trên MoreNote, thêm Textbox, đánh dấu tick vào các ô vuông và kéo chữ ký cá nhân của mình vào đúng vị trí. Toàn bộ thao tác chỉ mất 30 giây.",
        imagePosition: "right",
        iconClass: "fa-solid fa-pen-fancy",
        imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "trinh-chuyen-doi-pdf": {
    title: "Trình chuyển đổi PDF",
    heroHeadline: "Chuyển đổi định dạng không biên giới",
    heroDescription: "Biến file PDF thành tài liệu Word, Excel, hình ảnh hoặc nhập trực tiếp văn bản từ PDF vào sổ tay MoreNote của bạn.",
    heroImageUrl: "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-right-left",
    colorClass: "bg-orange-50 text-orange-600",
    benefits: [
      { iconClass: "fa-solid fa-file-word", title: "PDF sang Word", description: "Giữ nguyên cấu trúc, font chữ và hình ảnh khi chuyển sang MS Word." },
      { iconClass: "fa-solid fa-file-image", title: "PDF sang JPG/PNG", description: "Trích xuất từng trang PDF thành các tệp hình ảnh sắc nét." },
      { iconClass: "fa-solid fa-file-import", title: "Import vào MoreNote", description: "Chuyển đổi tức thì nội dung PDF thành khối văn bản (Blocks) có thể chỉnh sửa." }
    ],
    detailedSections: [
      {
        title: "Bảo toàn nguyên vẹn Layout",
        description: "Lỗi font chữ? Hình ảnh bay tứ tung? Điều đó sẽ không xảy ra. Trình chuyển đổi sử dụng bộ parse AI để nhận diện từng bảng biểu (Tables), canh lề (Margins), đảm bảo file Word của bạn giống hệ file gốc đến 99%.",
        imagePosition: "left",
        iconClass: "fa-solid fa-wand-magic-sparkles",
        imageUrl: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  "so-tay-truc-tuyen": {
    title: "Sổ tay trực tuyến",
    heroHeadline: "Gắn kết tri thức mọi lúc, mọi nơi",
    heroDescription: "Lưu giữ an toàn trên đám mây, Sổ tay trực tuyến của MoreNote là trung tâm kiến thức kỹ thuật số đồng hành suốt đời cùng bạn.",
    heroImageUrl: "https://images.unsplash.com/photo-1507925922849-cbe9c00b73c9?auto=format&fit=crop&q=80&w=1200",
    iconClass: "fa-solid fa-book",
    colorClass: "bg-emerald-50 text-emerald-600",
    benefits: [
      { iconClass: "fa-solid fa-shield-cat", title: "Bảo vệ riêng tư", description: "Dữ liệu được mã hóa hai chiều. Chỉ bạn mới có chìa khóa truy cập (E2EE)." },
      { iconClass: "fa-solid fa-clock-rotate-left", title: "Auto-save", description: "Không bao giờ lo mất dữ liệu, mọi phím bạn gõ đều được lưu liên tục." },
      { iconClass: "fa-solid fa-laptop-code", title: "Ứng dụng Native", description: "Cài đặt trên Windows, macOS, iOS và Android để có tốc độ mượt mà nhất." }
    ],
    detailedSections: [
      {
        title: "Truy cập xuyên suốt các thiết bị",
        description: "Bắt đầu viết một bài luận trên máy tính Windows ở cơ quan. Khi đi trên tàu điện về nhà, bạn mở iPhone ra và tiếp tục viết chính xác chỗ bạn vừa dừng lại. Sự liền mạch là chìa khóa của năng suất.",
        imagePosition: "right",
        iconClass: "fa-solid fa-mobile-screen",
        imageUrl: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=800"
      }
    ]
  }
};
