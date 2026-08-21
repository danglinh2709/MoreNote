import { CommonData } from "@/types/common";

export const commonData: CommonData = {
  header: {
    logo: { first: "More", second: "Note" },
    links: {
      why: "Tại sao lại là MoreNote?",
      explore: "Khám phá",
      plan: "Kế hoạch",
      enterprise: "Doanh nghiệp",
      getStarted: "GET STARTED"
    },
    dropdown: {
      solutions: {
        title: "Giải pháp",
        items: [
          { label: "Ghi chú", slug: "ghi-chu" },
          { label: "Tự tổ chức", slug: "tu-to-chuc" },
          { label: "Năng suất", slug: "nang-suat" },
          { label: "Các đội", slug: "cac-doi" }
        ]
      },
      features: {
        title: "Đặc trưng",
        items: [
          { label: "Tính năng AI", slug: "tinh-nang-ai" },
          { label: "Sự hợp tác", slug: "su-hop-tac" },
          { label: "Web Clipper", slug: "web-clipper" },
          { label: "Tìm kiếm nâng cao", slug: "tim-kiem-nang-cao" },
          { label: "Quét tài liệu", slug: "quet-tai-lieu" },
          { label: "Cá nhân hóa", slug: "ca-nhan-hoa" },
          { label: "Nhiệm vụ", slug: "nhiem-vu" },
          { label: "Lịch", slug: "lich" }
        ]
      },
      aiEcosystem: {
        title: "Hệ sinh thái AI",
        items: [
          { label: "Phiên âm AI", slug: "phien-am-ai" },
          { label: "Viết lại AI", slug: "viet-lai-ai" },
          { label: "Chuyển văn bản thành giọng nói bằng AI", slug: "chuyen-van-ban-thanh-giong-noi-bang-ai" },
          { label: "Người ghi chép cuộc họp AI", slug: "nguoi-ghi-chep-cuoc-hop-ai" },
          { label: "Biểu đồ AI", slug: "bieu-do-ai" },
          { label: "Máy dò AI", slug: "may-do-ai" }
        ]
      },
      productivity: {
        title: "Năng suất hệ sinh thái",
        items: [
          { label: "Trình chỉnh sửa PDF", slug: "trinh-chinh-sua-pdf" },
          { label: "Trình chuyển đổi PDF", slug: "trinh-chuyen-doi-pdf" },
          { label: "Sổ tay trực tuyến", slug: "so-tay-truc-tuyen" }
        ]
      }
    },
    modal: {
      title: "How do you plan to use our app?",
      subtitle: "We’ll set up the best experience for your needs.",
      options: [
        { text: "For my productivity", icon: "fa-solid fa-chart-line" },
        { text: "To work with others", icon: "fa-solid fa-users" },
        { text: "For my enterprise", icon: "fa-solid fa-briefcase" }
      ]
    }
  },
  footer: {
    logo: "Morenote",
    tagline: "Ghi chú thông minh, kết nối mọi ý tưởng.",
    links: [
      { text: "Giới thiệu", url: "/about" },
      { text: "Liên hệ", url: "/contact" },
      { text: "Chính sách bảo mật", url: "/privacy" },
      { text: "Điều khoản", url: "/terms" }
    ],
    copyright: "© 2025 Morenote Corporation. All rights reserved."
  }
};
