import { FeatureData } from "../featureContent";

export const phienAmAi: FeatureData = {
  title: "Phiên âm AI",
  heroHeadline: "Chuyển giọng nói thành văn bản chính xác",
  heroDescription: "Bạn vừa ghi âm một cuộc phỏng vấn dài 2 tiếng? Đừng lãng phí cả ngày để nghe và gõ lại. AI của chúng tôi sẽ chuyển toàn bộ file audio thành văn bản trong tíc tắc với độ chính xác lên đến 99%.",
  heroImageUrl: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=1200",
  iconClass: "fa-solid fa-ear-listen",
  colorClass: "bg-blue-50 text-blue-600",
  benefits: [
    { iconClass: "fa-solid fa-microphone-lines", title: "Ghi âm trực tiếp", description: "Mở app, bấm ghi âm. Vừa nói, bạn vừa nhìn thấy từng chữ được gõ ra trên màn hình theo thời gian thực." },
    { iconClass: "fa-solid fa-users-rays", title: "Nhận diện người nói (Diarization)", description: "Tự động phân biệt giọng nói: Diễn giả A nói gì, Diễn giả B nói gì, và tự động xuống dòng ngắt đoạn." },
    { iconClass: "fa-solid fa-language", title: "Hỗ trợ Đa ngôn ngữ", description: "Nhận diện trôi chảy Tiếng Việt (bao gồm cả phương ngữ Bắc-Trung-Nam), Tiếng Anh và 50 ngôn ngữ khác." },
    { iconClass: "fa-solid fa-file-audio", title: "Tải file có sẵn", description: "Hỗ trợ import các định dạng âm thanh/video phổ biến (MP3, WAV, MP4) để AI bóc băng." },
    { iconClass: "fa-solid fa-highlighter", title: "Highlight âm thanh", description: "Bấm vào một từ trong văn bản, đoạn ghi âm sẽ tự động tua đến đúng giây đó để bạn nghe lại." }
  ],
  detailedSections: [
    {
      title: "Xử lý âm thanh thông minh trong môi trường ồn",
      description: "Không còn phải chật vật tua đi tua lại các đoạn ghi âm mờ nhạt ở quán cafe. Thuật toán AI lọc nhiễu tự động sẽ làm rõ lời nói, loại bỏ tiếng xe cộ, tiếng nhạc nền, đảm bảo bản phiên âm (Transcript) sạch sẽ nhất có thể.",
      imagePosition: "right",
      iconClass: "fa-solid fa-waveform",
      imageUrl: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Trích xuất phụ đề (SRT/VTT)",
      description: "Dành cho các nhà sáng tạo nội dung (Youtuber, Tiktoker): Sau khi AI bóc băng đoạn video, bạn có thể xuất thẳng ra file định dạng phụ đề .SRT hoặc .VTT với mã thời gian (Timecode) được căn chỉnh chuẩn xác từng khung hình.",
      imagePosition: "left",
      iconClass: "fa-solid fa-closed-captioning",
      imageUrl: "https://images.unsplash.com/photo-1626544827763-d516dce335e2?auto=format&fit=crop&q=80&w=800"
    }
  ],
  howItWorks: [
    { step: '01', title: 'Tải file âm thanh', description: 'Hỗ trợ định dạng MP3, WAV, MP4 từ máy tính hoặc điện thoại.', iconClass: 'fa-solid fa-upload' },
    { step: '02', title: 'AI xử lý', description: 'Hệ thống bóc băng ghi âm và nhận diện người nói (Speaker Diarization).', iconClass: 'fa-solid fa-microchip' },
    { step: '03', title: 'Xuất văn bản', description: 'Tải xuống file Word hoàn chỉnh kèm mốc thời gian chính xác.', iconClass: 'fa-solid fa-file-word' }
  ],
  metrics: [
    { value: '99%', label: 'Độ chính xác' },
    { value: '98+', label: 'Ngôn ngữ hỗ trợ' },
    { value: '10p', label: 'Xử lý file 1 tiếng' },
    { value: 'Speaker', label: 'Tự nhận diện người nói' }
  ],
  testimonial: {
    quote: "Là một nhà báo, tôi thường xuyên phải phỏng vấn. MoreNote đã cứu rỗi cuộc đời tôi. Tôi chỉ việc ném file ghi âm vào, đi pha tách cafe, quay lại là có nguyên bài phỏng vấn dài 10 trang đã được gõ sẵn chữ.",
    author: "Nhà báo Minh Quang",
    role: "Tạp chí Kinh Tế"
  },
  faq: [
    { question: "Mất bao lâu để phiên âm một file audio 1 tiếng?", answer: "Thông thường, tốc độ xử lý của AI là x10. Nghĩa là một file 60 phút sẽ chỉ mất khoảng 5-6 phút để bóc băng hoàn tất." },
    { question: "Tôi có thể sửa trực tiếp trên bản phiên âm không?", answer: "Có. Bản phiên âm hoạt động như một trình soạn thảo văn bản bình thường. Bạn có thể xóa từ thừa, sửa lỗi chính tả trực tiếp trên đó." },
    { question: "AI có dịch luôn nội dung sang tiếng Việt không?", answer: "Có. Bạn có thể yêu cầu AI vừa nghe Tiếng Anh, vừa dịch và xuất ra văn bản Tiếng Việt trong cùng một lúc." }
  ]
};
