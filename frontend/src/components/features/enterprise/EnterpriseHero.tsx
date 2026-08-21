import React from 'react';
import { motion } from 'framer-motion';

const EnterpriseHero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white -z-10"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tight leading-[1.1]">
            Làm việc nhóm hiệu quả hơn.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Không bao giờ mất ý tưởng.</span>
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed font-medium">
            MoreNote Enterprise kết nối mọi kiến thức của công ty vào một không gian an toàn duy nhất. Trao quyền cho đội ngũ của bạn làm việc đồng bộ ở bất cứ đâu.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="w-full sm:w-auto px-8 h-14 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-zinc-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Liên hệ Kinh doanh
            </button>
            <button className="w-full sm:w-auto px-8 h-14 bg-white text-zinc-900 border border-zinc-200 font-bold rounded-2xl hover:bg-zinc-50 transition-all shadow-sm hover:shadow-md">
              Dùng thử miễn phí
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="aspect-[16/9] rounded-3xl bg-zinc-50 border border-zinc-200 shadow-2xl overflow-hidden relative">
             {/* Mockup Dashboard Image placeholder */}
             <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-white flex items-center justify-center">
                <img src="/imglist/collaboration.webp" alt="Dashboard Mockup" className="w-full h-full object-cover" />
             </div>
             {/* UI overlay mockups */}
             <div className="absolute top-4 left-4 right-4 h-14 bg-white/80 backdrop-blur-md rounded-2xl border border-zinc-200 shadow-sm flex items-center px-4">
               <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-400"></div>
                 <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                 <div className="w-3 h-3 rounded-full bg-green-400"></div>
               </div>
               <div className="ml-8 w-64 h-6 bg-zinc-100 rounded-lg"></div>
             </div>
             {/* Fake Sidebar */}
             <div className="absolute top-22 left-4 bottom-4 w-48 bg-white/80 backdrop-blur-md rounded-2xl border border-zinc-200 shadow-sm flex flex-col p-4 space-y-4">
                <div className="w-full h-4 bg-zinc-100 rounded-md"></div>
                <div className="w-3/4 h-4 bg-zinc-100 rounded-md"></div>
                <div className="w-5/6 h-4 bg-zinc-100 rounded-md"></div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default EnterpriseHero;
