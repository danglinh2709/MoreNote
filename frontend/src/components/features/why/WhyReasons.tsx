import React from 'react';
import { motion } from 'framer-motion';

const WhyReasons: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-50 border-y border-zinc-200">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-zinc-900 tracking-tight">Từ hỗn độn đến trật tự</h2>
          <p className="text-lg text-zinc-500 mt-4 font-medium max-w-2xl mx-auto">Vấn đề của các ứng dụng ghi chú truyền thống là chúng giống như những cái thùng rác kỹ thuật số. Bạn vứt mọi thứ vào đó và không bao giờ tìm lại được.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 bg-white rounded-[2rem] border border-red-100 shadow-xl shadow-red-50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10"></div>
            <div className="w-14 h-14 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
              <i className="fa-solid fa-folder-tree text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 mb-4">Ghi chú truyền thống</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-600 font-medium"><i className="fa-solid fa-xmark text-red-400 mt-1"></i> Quá nhiều thư mục lồng nhau phức tạp.</li>
              <li className="flex gap-3 text-zinc-600 font-medium"><i className="fa-solid fa-xmark text-red-400 mt-1"></i> Tìm kiếm chậm chạp, dựa hoàn toàn vào từ khóa chính xác.</li>
              <li className="flex gap-3 text-zinc-600 font-medium"><i className="fa-solid fa-xmark text-red-400 mt-1"></i> Mất thời gian định dạng thủ công (Format).</li>
            </ul>
          </motion.div>

          {/* Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 md:p-12 bg-zinc-900 rounded-[2rem] shadow-2xl relative overflow-hidden text-white"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-bl-full -z-10"></div>
             <div className="w-14 h-14 bg-zinc-800 text-blue-400 border border-zinc-700 rounded-2xl flex items-center justify-center mb-8 shadow-md">
              <i className="fa-solid fa-brain text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Cách giải quyết của MoreNote</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-300 font-medium"><i className="fa-solid fa-check text-blue-400 mt-1"></i> Phân loại thông minh bằng Tag và Không gian ảo.</li>
              <li className="flex gap-3 text-zinc-300 font-medium"><i className="fa-solid fa-check text-blue-400 mt-1"></i> Tìm kiếm theo ngữ cảnh, AI hiểu ý định của bạn.</li>
              <li className="flex gap-3 text-zinc-300 font-medium"><i className="fa-solid fa-check text-blue-400 mt-1"></i> Viết tự do, AI tự động tóm tắt và căn chỉnh định dạng.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default WhyReasons;
