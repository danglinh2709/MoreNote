import React from 'react';
import { motion } from 'framer-motion';

const WhyHero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-white flex flex-col items-center text-center">
      {/* Subtle glowing background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-blue-50 to-transparent blur-[100px] rounded-full opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-sm font-semibold text-zinc-600 mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Tầm nhìn của chúng tôi
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-zinc-900 tracking-tighter leading-[1.05]">
            Ghi chú không chỉ để lưu trữ. <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">Mà để tư duy.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed pt-6">
            Chúng ta thu thập quá nhiều thông tin nhưng lại hiểu quá ít. MoreNote ra đời để giải quyết nghịch lý đó, giúp bạn tổ chức sự hỗn loạn thành tri thức.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
export default WhyHero;
