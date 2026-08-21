import { EnterpriseData } from "@/types/pages";

export const enterpriseData: EnterpriseData = {
  hero: {
    title: "MoreNote dành cho Doanh nghiệp",
    description: "Tăng cường năng suất đội ngũ với hệ thống quản lý tri thức tập trung và bảo mật cao cấp.",
    primaryCTA: "Liên hệ tư vấn",
    secondaryCTA: "Xem bảng giá"
  },
  benefits: {
    title: "Lợi ích cho tổ chức",
    items: [
      {
        icon: "fa-solid fa-users",
        title: "Cộng tác thời gian thực",
        description: "Cả đội cùng làm việc trên một tài liệu, mọi lúc mọi nơi."
      },
      {
        icon: "fa-solid fa-shield-h",
        title: "Quản trị tập trung",
        description: "Kiểm soát quyền truy cập và bảo mật dữ liệu toàn công ty."
      },
      {
        icon: "fa-solid fa-chart-line",
        title: "Báo cáo năng suất",
        description: "Theo dõi tiến độ công việc và hiệu suất của từng thành viên."
      }
    ]
  },
  features: [
    {
      title: "Không gian làm việc chung",
      description: "Tạo các workspace riêng biệt cho từng phòng ban hoặc dự án.",
      image: "/imglist/collaboration.webp",
      reverse: false
    },
    {
      title: "Tích hợp mạnh mẽ",
      description: "Kết nối với các công cụ bạn đang dùng như Slack, Microsoft Teams, và Google Drive.",
      image: "/imglist/aOO1Ap5xUNkB1koW_satellite-transcribe.avif",
      reverse: true
    }
  ],
  cta: {
    title: "Sẵn sàng nâng tầm doanh nghiệp của bạn?",
    subtitle: "Tham gia cùng hàng ngàn doanh nghiệp đang sử dụng MoreNote để dẫn đầu.",
    button: "Bắt đầu ngay"
  }
};
