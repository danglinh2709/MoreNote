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
        items: ["Ghi chú", "Tự tổ chức", "Năng suất", "Các đội"]
      },
      features: {
        title: "Đặc trưng",
        items: ["Tính năng AI", "Sự hợp tác", "Web Clipper", "Tìm kiếm nâng cao", "Quét tài liệu", "Cá nhân hóa", "Nhiệm vụ", "Lịch"]
      },
      aiEcosystem: {
        title: "Hệ sinh thái AI",
        items: ["Phiên âm AI", "Viết lại AI", "Chuyển văn bản thành giọng nói bằng AI", "Người ghi chép cuộc họp AI", "Biểu đồ AI", "Máy đồ AI"]
      },
      productivity: {
        title: "Năng suất hệ sinh thái",
        items: ["Trình chỉnh sửa PDF", "Trình chuyển đổi PDF", "Sổ tay trực tuyến"]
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
