import React from 'react';
import { motion } from 'framer-motion';

const WhyValueGrid: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-zinc-900 tracking-tight">Thiết kế theo triết lý Tối giản</h2>
          <p className="text-lg text-zinc-500 mt-4 font-medium max-w-2xl mx-auto">Mọi tính năng đều được tối ưu hóa để không làm đứt đoạn dòng suy nghĩ của bạn.</p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[250px]">
          
          {/* Box 1 (Spans 2 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-zinc-50 rounded-[2rem] p-8 border border-zinc-200 relative overflow-hidden group hover:bg-zinc-100 transition-colors"
          >
            <div className="relative z-10 w-full md:w-2/3">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                <i className="fa-solid fa-bolt text-xl text-amber-500"></i>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-2">Tốc độ chớp nhoáng</h3>
              <p className="text-zinc-600 font-medium">Kiến trúc Local-first đảm bảo mọi thao tác gõ phím, tìm kiếm đều phản hồi lập tức ngay cả khi không có mạng.</p>
            </div>
            {/* Visual */}
            <div className="absolute right-[-10%] bottom-[-20%] w-64 h-64 opacity-5 group-hover:opacity-10 transition-opacity">
               <i className="fa-solid fa-fighter-jet text-[12rem] text-zinc-900"></i>
            </div>
          </motion.div>

          {/* Box 2 (1 column) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900 text-white rounded-[2rem] p-8 border border-zinc-800 relative overflow-hidden group shadow-xl"
          >
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md">
              <i className="fa-solid fa-eye-slash text-xl text-zinc-300"></i>
            </div>
            <h3 className="text-2xl font-bold mb-2">Giao diện Zen</h3>
            <p className="text-zinc-400 font-medium">Loại bỏ mọi nút bấm thừa. Chỉ còn bạn và những trang giấy trắng tinh khiết.</p>
          </motion.div>

          {/* Box 3 (1 column) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50 rounded-[2rem] p-8 border border-blue-100 relative overflow-hidden group"
          >
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
              <i className="fa-solid fa-robot text-xl text-blue-500"></i>
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2">AI thầm lặng</h3>
            <p className="text-blue-700/80 font-medium">Tự động gắn thẻ và liên kết các ý tưởng mà bạn không cần yêu cầu.</p>
          </motion.div>

          {/* Box 4 (Spans 2 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-zinc-50 rounded-[2rem] p-8 border border-zinc-200 relative overflow-hidden group hover:bg-zinc-100 transition-colors flex flex-col sm:flex-row items-center"
          >
             <div className="flex-1 z-10 pr-0 sm:pr-8 mb-6 sm:mb-0">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                <i className="fa-solid fa-lock text-xl text-emerald-500"></i>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-2">Riêng tư tuyệt đối</h3>
              <p className="text-zinc-600 font-medium">Dữ liệu của bạn được mã hóa hoàn toàn. Chúng tôi không thể đọc, và AI không được dùng dữ liệu của bạn để huấn luyện.</p>
            </div>
            <div className="flex-1 flex justify-center items-center w-full">
              <img src="/imglist/security.webp" alt="Security" className="w-48 h-auto object-contain mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-500" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
export default WhyValueGrid;
