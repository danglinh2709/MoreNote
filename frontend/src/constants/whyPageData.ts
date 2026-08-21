import { WhyPageData } from "@/types/pages";

export const whyPageData: WhyPageData = {
  hero: {
    title: "Tại sao chọn MoreNote?",
    subtitle: "Giải pháp ghi chú thông minh giúp bạn quản lý cuộc sống và công việc một cách khoa học nhất.",
    cta: "Thử ngay miễn phí"
  },
  features: [
    {
      id: "capture",
      tag: "CAPTURE",
      title: "Ghi lại mọi thứ quan trọng",
      description: "Lưu trữ văn bản, hình ảnh, âm thanh và trang web chỉ với một cú nhấp chuột. Không bao giờ bỏ lỡ một ý tưởng hay.",
      cta: "Tìm hiểu thêm",
      image: "/imglist/aN_2Np5xUNkB1dRU_feature-capture.avif"
    },
    {
      id: "organize",
      tag: "ORGANIZE",
      title: "Sắp xếp theo cách của bạn",
      description: "Hệ thống thẻ tag và sổ tay thông minh giúp bạn tìm thấy thông tin cần thiết trong nháy mắt.",
      cta: "Khám phá tính năng",
      image: "/imglist/aN_2N55xUNkB1dRV_feature-organize.avif"
    }
  ],
  grid: {
    title: "Giá trị chúng tôi mang lại",
    items: [
      {
        icon: "fa-solid fa-bolt",
        title: "Tốc độ",
        description: "Mở ứng dụng và ghi chú ngay lập tức, không độ trễ."
      },
      {
        icon: "fa-solid fa-sync",
        title: "Đồng bộ",
        description: "Dữ liệu của bạn có mặt trên mọi thiết bị bạn sở hữu."
      },
      {
        icon: "fa-solid fa-lock",
        title: "Bảo mật",
        description: "Mã hóa đầu cuối giúp dữ liệu của bạn luôn an toàn."
      },
      {
        icon: "fa-solid fa-smile",
        title: "Dễ sử dụng",
        description: "Giao diện tối giản, tập trung vào trải nghiệm người dùng."
      }
    ]
  }
};
