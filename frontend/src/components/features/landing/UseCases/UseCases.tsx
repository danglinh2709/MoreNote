import React from 'react';
import { motion } from 'framer-motion';

const cases = [
  {
    title: "Dành cho Cá nhân & Học giả",
    icon: "fa-solid fa-graduation-cap",
    color: "text-blue-500",
    bg: "bg-blue-50",
    desc: "Xây dựng hệ thống Zettelkasten cá nhân. Liên kết các tài liệu nghiên cứu, bài báo và suy nghĩ của bạn thành một mạng lưới tri thức khổng lồ. AI giúp bạn tóm tắt luận văn trong vài giây."
  },
  {
    title: "Dành cho Startup & Đội nhóm",
    icon: "fa-solid fa-rocket",
    color: "text-orange-500",
    bg: "bg-orange-50",
    desc: "Xây dựng Wiki công ty, quản lý quy trình Onboarding, và theo dõi tiến độ dự án Agile. Phân quyền chặt chẽ giúp dữ liệu luôn an toàn mà vẫn đảm bảo tính minh bạch trong nhóm."
  },
  {
    title: "Dành cho Nhà sáng tạo",
    icon: "fa-solid fa-pen-fancy",
    color: "text-pink-500",
    bg: "bg-pink-50",
    desc: "Lên ý tưởng kịch bản YouTube, lập kế hoạch nội dung mạng xã hội. Trợ lý AI tích hợp giúp bạn vượt qua tình trạng bí ý tưởng (Writer's Block) và soạn thảo nhanh gấp 10 lần."
  }
];

const UseCases: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b border-zinc-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-zinc-900 tracking-tight">Thiết kế riêng cho cách bạn làm việc</h2>
          <p className="text-xl text-zinc-500 font-medium max-w-2xl mx-auto mt-4">Dù bạn đang quản lý một công ty hay chỉ đang viết nhật ký, MoreNote đều có thể tùy biến linh hoạt để phù hợp với nhu cầu của bạn.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200 hover:shadow-xl transition-all group hover:-translate-y-1"
            >
              <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-6`}>
                <i className={`${item.icon} text-2xl ${item.color}`}></i>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">{item.title}</h3>
              <p className="text-zinc-600 font-medium leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default UseCases;
