import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = [
  {
    id: "notes",
    title: "Ghi chú & Tài liệu",
    desc: "Trải nghiệm viết tuyệt vời. Giao diện tối giản giúp bạn tập trung 100% vào ý tưởng.",
    icon: "fa-solid fa-pen-nib",
    image: "/imglist/aN_2Np5xUNkB1dRU_feature-capture.avif"
  },
  {
    id: "tasks",
    title: "Quản lý Công việc",
    desc: "Biến ghi chú thành hành động. Quản lý Task linh hoạt với bảng Kanban hoặc danh sách.",
    icon: "fa-solid fa-list-check",
    image: "/imglist/aN_2N55xUNkB1dRV_feature-organize.avif"
  },
  {
    id: "ai",
    title: "Trợ lý AI tích hợp",
    desc: "Tự động tóm tắt, viết lại, hoặc lên dàn ý. Viết nhanh hơn gấp 10 lần.",
    icon: "fa-solid fa-wand-magic-sparkles",
    image: "/imglist/aONj4J5xUNkB1jZ9_feature-search.avif"
  }
];

const IntroFeature: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeData = tabs.find(t => t.id === activeTab)!;

  return (
    <section className="py-24 md:py-32 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight">Mọi thứ bạn cần. Tại một nơi.</h2>
          <p className="text-xl text-zinc-500 font-medium max-w-2xl mx-auto mt-4">Thay vì dùng 5 ứng dụng khác nhau, MoreNote hợp nhất ghi chú, dự án, và AI vào một không gian liền mạch.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Tabs */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            {tabs.map((tab) => (
              <div 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`p-6 rounded-2xl cursor-pointer transition-all ${
                  activeTab === tab.id 
                  ? 'bg-white shadow-xl border border-zinc-200' 
                  : 'hover:bg-zinc-100 border border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <i className={`${tab.icon} text-2xl mb-4 ${activeTab === tab.id ? 'text-blue-600' : 'text-zinc-400'}`}></i>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">{tab.title}</h3>
                <p className="text-sm font-medium text-zinc-500">{tab.desc}</p>
              </div>
            ))}
          </div>

          {/* Visual Showcase */}
          <div className="w-full lg:w-2/3">
            <div className="aspect-[4/3] rounded-[2rem] bg-white border border-zinc-200 shadow-2xl p-2 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  src={activeData.image}
                  alt={activeData.title}
                  className="w-full h-full object-cover rounded-[1.5rem]"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default IntroFeature;
