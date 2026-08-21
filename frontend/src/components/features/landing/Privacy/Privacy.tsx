import React from 'react';
import { motion } from 'framer-motion';

const Privacy: React.FC = () => {
  return (
    <section className="py-32 bg-zinc-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-zinc-900 to-zinc-900"></div>
      <div className="container mx-auto px-4 max-w-5xl relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        <div className="flex-1 space-y-8">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
            <i className="fa-solid fa-fingerprint text-3xl text-emerald-400"></i>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Dữ liệu của bạn. <br/>
            <span className="text-zinc-400">Thuộc về bạn.</span>
          </h2>
          <p className="text-xl text-zinc-400 font-medium leading-relaxed">
            MoreNote được xây dựng dựa trên nguyên tắc Local-first. Dữ liệu của bạn luôn tồn tại trên thiết bị của bạn trước. Khi đồng bộ, nó được mã hóa End-to-End tuyệt đối.
          </p>
          <ul className="space-y-4 pt-4">
            <li className="flex items-center gap-3 text-lg text-zinc-300">
              <i className="fa-solid fa-shield text-emerald-500"></i> Không bán dữ liệu cho bên thứ ba
            </li>
            <li className="flex items-center gap-3 text-lg text-zinc-300">
              <i className="fa-solid fa-shield text-emerald-500"></i> AI không dùng dữ liệu để huấn luyện
            </li>
            <li className="flex items-center gap-3 text-lg text-zinc-300">
              <i className="fa-solid fa-shield text-emerald-500"></i> Tuân thủ nghiêm ngặt tiêu chuẩn GDPR
            </li>
          </ul>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex-1 w-full"
        >
          <div className="aspect-square rounded-[2rem] bg-zinc-800 border border-zinc-700 shadow-2xl p-8 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent"></div>
             <img src="/imglist/security.webp" alt="Privacy & Security" className="w-full h-full object-contain drop-shadow-2xl z-10" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
export default Privacy;
