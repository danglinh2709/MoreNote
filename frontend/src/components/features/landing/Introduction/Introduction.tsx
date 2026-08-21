import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { motion } from 'framer-motion';

const Introduction: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white text-center">
      {/* Abstract Background */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
         <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-indigo-50 via-white to-white blur-[100px] rounded-full opacity-80 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-sm font-bold text-blue-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            MoreNote AI 2.0 đã ra mắt
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-zinc-900 tracking-tighter leading-[1.05]">
            Nghĩ lớn hơn.<br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Làm việc thông minh hơn.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed pt-2">
            Không gian làm việc hợp nhất thế hệ mới. Trợ lý AI tích hợp giúp bạn viết, lên kế hoạch và sắp xếp mọi thứ trong chớp mắt.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link to={ROUTES.REGISTRATION}>
              <button className="w-full sm:w-auto px-8 h-14 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-zinc-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                Bắt đầu miễn phí
              </button>
            </Link>
            <Link to={ROUTES.EXPLORE}>
              <button className="w-full sm:w-auto px-8 h-14 bg-white text-zinc-900 border border-zinc-200 font-bold rounded-2xl hover:bg-zinc-50 transition-all shadow-sm hover:shadow-md">
                Khám phá tính năng
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Floating Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-20 relative max-w-5xl mx-auto group"
        >
          <div className="relative rounded-[2rem] bg-zinc-100/50 p-2 border border-zinc-200/50 shadow-2xl backdrop-blur-sm">
             <div className="aspect-[16/10] rounded-[1.5rem] bg-white border border-zinc-200 shadow-sm overflow-hidden relative">
                <img src="/imglist/user-onboarding-redesign.webp" alt="MoreNote Interface" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Introduction;
