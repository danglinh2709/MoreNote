import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { commonData } from "@/constants/commonData";
import { featureContent } from "@/constants/featureContent";

const ExplorePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white pt-12 pb-16 md:pt-16 md:pb-24 border-b border-gray-100 relative overflow-hidden">
          {/* Animated Background Blobs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-full pointer-events-none opacity-50 z-0">
             <motion.div 
               animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
               transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
               className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-100 blur-[100px]"
             />
             <motion.div 
               animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple-100 blur-[100px]"
             />
          </div>

          <div className="container mx-auto px-4 text-center max-w-4xl space-y-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6">
                <i className="fa-solid fa-compass"></i>
                Trung tâm Tính năng
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-tight">
                Khám phá sức mạnh vô hạn của MoreNote
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto"
            >
              21 công cụ mạnh mẽ được thiết kế để giải phóng tiềm năng sáng tạo và tối ưu hóa năng suất làm việc của bạn.
            </motion.p>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 max-w-7xl space-y-32">
            
            {Object.entries(commonData.header.dropdown).map(([key, section], sIdx) => (
              <motion.div 
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
              >
                {/* Section Header */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                    {/* Add appropriate icon based on section */}
                    {key === 'solutions' && <i className="fa-solid fa-lightbulb text-xl text-yellow-500"></i>}
                    {key === 'features' && <i className="fa-solid fa-star text-xl text-blue-500"></i>}
                    {key === 'aiEcosystem' && <i className="fa-solid fa-wand-magic-sparkles text-xl text-purple-500"></i>}
                    {key === 'productivity' && <i className="fa-solid fa-rocket text-xl text-emerald-500"></i>}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-gray-900">{section.title}</h2>
                    <p className="text-gray-500 font-medium">Khám phá các công cụ hỗ trợ {section.title.toLowerCase()}</p>
                  </div>
                </div>

                {/* Feature Grid */}
                <motion.div 
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
                  }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-50px" }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  {section.items.map((item, idx) => {
                    const content = featureContent[item.slug];
                    const iconClass = content?.iconClass || "fa-solid fa-cube";
                    const colorClass = content?.colorClass || "bg-gray-100 text-gray-600";
                    const shortDesc = content?.heroDescription 
                      ? content.heroDescription.substring(0, 80) + "..." 
                      : "Khám phá cách tính năng này giúp bạn tối ưu hóa công việc hàng ngày.";

                    return (
                      <motion.div key={idx} variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }} className="h-full">
                        <Link 
                          to={`/explore/${item.slug}`}
                          className="group bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
                        >
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${colorClass}`}>
                            <i className={`${iconClass} text-2xl`}></i>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                            {item.label}
                          </h3>
                          <p className="text-gray-500 font-medium text-sm leading-relaxed mb-6 flex-1">
                            {shortDesc}
                          </p>
                          <div className="flex items-center gap-2 text-sm font-bold text-blue-600 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mt-auto">
                            Tìm hiểu thêm <i className="fa-solid fa-arrow-right"></i>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>
            ))}

          </div>
        </section>

        {/* Global CTA */}
        <section className="py-24 bg-gray-900 text-white border-t border-gray-800">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-8">
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Tất cả tính năng trong một ứng dụng duy nhất.
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed">
              Ngừng việc nhảy qua nhảy lại giữa 10 ứng dụng khác nhau. Bắt đầu xây dựng không gian làm việc số của riêng bạn ngay hôm nay.
            </p>
            <div className="pt-6">
              <Link 
                to="/registration" 
                className="inline-block px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-500 transition-colors shadow-xl"
              >
                Tạo tài khoản Miễn phí
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ExplorePage;
