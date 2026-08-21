import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Không gian làm việc chung thông minh",
    description: "Tạo các Không gian (Spaces) riêng biệt cho từng phòng ban hoặc dự án. Mọi tài liệu, ghi chú, và ý tưởng đều được tập trung tại một nơi, giúp cả nhóm luôn nắm bắt thông tin nhanh chóng mà không cần chuyển đổi ứng dụng.",
    icon: "fa-solid fa-users-viewfinder",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    points: ["Thư mục dùng chung an toàn", "Bình luận và phản hồi theo thời gian thực", "Kiểm soát phiên bản lịch sử"]
  },
  {
    title: "Tìm kiếm mọi thứ với AI",
    description: "Bộ não thứ hai của doanh nghiệp bạn. Trợ lý AI của MoreNote có khả năng đọc hiểu ngữ cảnh, tìm kiếm nội dung bên trong file đính kèm, hình ảnh, và thậm chí cả chữ viết tay, trả về kết quả trong tíc tắc.",
    icon: "fa-solid fa-wand-magic-sparkles",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    points: ["Phân tích văn bản bằng AI", "Trích xuất thông tin tự động", "Gợi ý liên kết tài liệu thông minh"]
  },
  {
    title: "Bảo mật cấp Doanh nghiệp",
    description: "Dữ liệu của công ty bạn là vô giá. Chúng tôi cung cấp các tính năng bảo mật hàng đầu: Đăng nhập một lần (SSO), Quản lý phân quyền chi tiết (RBAC), và mã hóa dữ liệu đầu cuối để bạn hoàn toàn yên tâm.",
    icon: "fa-solid fa-shield-halved",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    points: ["Mã hóa AES-256", "Chứng nhận SOC2 & GDPR", "Quản lý thiết bị từ xa"]
  }
];

const EnterpriseFeatures: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {features.map((feature, idx) => (
          <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 1 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="flex-1 space-y-6 lg:max-w-xl"
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.bgColor} flex items-center justify-center shadow-sm`}>
                <i className={`${feature.icon} text-3xl ${feature.color}`}></i>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 tracking-tight leading-tight">
                {feature.title}
              </h2>
              <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                {feature.description}
              </p>
              <ul className="space-y-4 pt-4">
                {feature.points.map((item, i) => (
                  <li key={i} className="flex items-center text-zinc-800 font-semibold text-lg">
                    <i className={`fa-solid fa-check ${feature.color} mr-4 text-sm bg-white shadow-sm p-1.5 rounded-full border border-zinc-100`}></i>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="flex-1 w-full"
            >
              <div className="aspect-square md:aspect-[4/3] rounded-[2.5rem] bg-zinc-50 border border-zinc-200 shadow-2xl relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-200 via-transparent to-transparent"></div>
                 <i className={`${feature.icon} text-9xl text-zinc-200 drop-shadow-sm`}></i>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default EnterpriseFeatures;
