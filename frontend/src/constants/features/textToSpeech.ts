import { FeatureData } from "../featureContent";

export const textToSpeech: FeatureData = {
  title: "Chuyển văn bản thành giọng nói bằng AI",
  heroHeadline: "Để tài liệu tự cất tiếng nói",
  heroDescription: "Giải phóng đôi mắt của bạn khỏi màn hình máy tính. Tính năng Text-to-Speech (TTS) biến mọi trang tài liệu, bài báo, hay sách điện tử thành một bản Podcast sống động với giọng đọc AI tự nhiên như người thật.",
  heroImageUrl: "https://images.unsplash.com/photo-1528696892704-5e1122852276?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-volume-high",
  colorClass: "bg-indigo-50 text-indigo-600",
  benefits: [
    { iconClass: "fa-solid fa-headphones", title: "Giọng đọc tự nhiên (Neural TTS)", description: "Sử dụng công nghệ học sâu mang lại ngữ điệu cảm xúc, biết ngắt nghỉ hợp lý ở dấu câu, không còn giọng robot đều đều." },
    { iconClass: "fa-solid fa-masks-theater", title: "Đa dạng giọng đọc", description: "Lựa chọn hàng chục giọng đọc khác nhau (Nam/Nữ, Trẻ/Già, Giọng Bắc/Nam/Trung) phù hợp với sở thích." },
    { iconClass: "fa-solid fa-gauge-high", title: "Tùy chỉnh tốc độ", description: "Nghe nhanh (1.2x, 1.5x, 2x) để tiết kiệm thời gian tiếp thu kiến thức mà âm thanh không bị méo." },
    { iconClass: "fa-solid fa-download", title: "Xuất file âm thanh MP3", description: "Tải bản audio xuống máy để chép vào điện thoại, máy nghe nhạc, nghe khi đang tập thể dục hoặc lái xe." },
    { iconClass: "fa-solid fa-book-open", title: "Đọc theo con trỏ", description: "Chữ trên màn hình sẽ tự động được tô sáng (Highlight) chạy theo tốc độ đọc của AI, giúp bạn dễ theo dõi." }
  ],
  detailedSections: [
    {
      title: "Đa nhiệm hiệu quả (Multitasking)",
      description: "Bạn có một danh sách dài các bài báo chuyên ngành cần đọc nhưng lại bận rộn việc nhà? Hãy cắm tai nghe vào, bật MoreNote và để AI đọc chúng cho bạn trong lúc bạn dọn dẹp, nấu ăn hay đi bộ. Biến thời gian 'chết' thành thời gian vàng tiếp thu kiến thức.",
      imagePosition: "right",
      iconClass: "fa-solid fa-podcast",
      imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Hỗ trợ học ngoại ngữ tuyệt vời",
      description: "Dành cho người học Tiếng Anh, tiếng Nhật, tiếng Trung... Bạn có thể paste một đoạn văn bản ngoại ngữ và yêu cầu AI đọc bằng giọng của người bản xứ. Tính năng này giúp bạn rèn luyện kỹ năng Nghe (Listening) và Phát âm (Shadowing) cực kỳ chuẩn xác.",
      imagePosition: "left",
      iconClass: "fa-solid fa-earth-asia",
      imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800"
    }
  ],
  metrics: [
    { value: '100+', label: 'Giọng đọc AI tự nhiên' },
    { value: '40', label: 'Ngôn ngữ được hỗ trợ' },
    { value: '0', label: 'Giọng robot khô khan' },
    { value: '1-Click', label: 'Tải file mp3' }
  ],
  howItWorks: [
    { step: '01', title: 'Chọn đoạn chữ', description: 'Bôi đen một đoạn văn bản hoặc chọn đọc cả bài dài.', iconClass: 'fa-solid fa-file-lines' },
    { step: '02', title: 'Chọn giọng đọc', description: 'Chọn Nam/Nữ, giọng Miền Bắc, Miền Nam, hoặc Tiếng Anh bản xứ.', iconClass: 'fa-solid fa-headphones' },
    { step: '03', title: 'Nghe Audio', description: 'Vừa nhâm nhi cà phê vừa nghe AI đọc lại tài liệu giống như nghe Podcast.', iconClass: 'fa-solid fa-circle-play' }
  ],
  testimonial: {
    quote: "Mắt tôi rất kém, không thể nhìn màn hình máy tính quá 2 tiếng. Tính năng đọc văn bản của MoreNote thực sự là vị cứu tinh. Giọng đọc Tiếng Việt miền Nam của nó hay và truyền cảm không khác gì biên tập viên radio.",
    author: "Cô Ngọc",
    role: "Giáo viên nghỉ hưu"
  },
  faq: [
    { question: "Giọng đọc AI có phát âm chuẩn các từ mượn tiếng Anh trong văn bản Tiếng Việt không?", answer: "Có. AI được huấn luyện để nhận diện các từ mượn phổ biến (như Internet, Marketing, Livestream) và phát âm chúng theo chuẩn tiếng Anh ngay giữa đoạn văn Tiếng Việt." },
    { question: "Tôi có thể đọc file PDF không?", answer: "Bạn chỉ cần import file PDF vào MoreNote, bôi đen toàn bộ văn bản và nhấn nút Play. AI sẽ đọc từ trang này sang trang khác một cách liền mạch." }
  ]
};
