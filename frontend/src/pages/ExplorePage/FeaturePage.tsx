import React, { useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { commonData } from "@/constants/commonData";
import { featureContent } from "@/constants/featureContent";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const FeaturePage: React.FC = () => {
  const { featureId } = useParams<{ featureId: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [featureId]);

  // Find the label for the current featureId from commonData (fallback)
  const featureLabel = useMemo(() => {
    for (const section of Object.values(commonData.header.dropdown)) {
      const found = section.items.find((item) => item.slug === featureId);
      if (found) return found.label;
    }
    return null;
  }, [featureId]);

  const content = featureId ? featureContent[featureId] : null;

  if (!featureLabel) {
    return (
      <div className="min-h-screen flex flex-col bg-white font-sans">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Feature not found</h1>
          <p className="text-gray-500 mb-8">The page you are looking for does not exist.</p>
          <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold">Go Home</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const title = content?.title || featureLabel;
  const headline = content?.heroHeadline || featureLabel;
  const description = content?.heroDescription || `Nội dung giới thiệu chi tiết về ${featureLabel.toLowerCase()}. Dữ liệu đang được cập nhật để mang lại trải nghiệm tốt nhất cho bạn.`;
  const iconClass = content?.iconClass || "fa-solid fa-image";
  const colorClass = content?.colorClass || "bg-blue-50 text-blue-600";
  const benefits = content?.benefits || [
    { iconClass: "fa-solid fa-check", title: "Lợi ích 1", description: "Mô tả ngắn gọn về lợi ích 1 mà tính năng mang lại cho người dùng." },
    { iconClass: "fa-solid fa-check", title: "Lợi ích 2", description: "Mô tả ngắn gọn về lợi ích 2 mà tính năng mang lại cho người dùng." },
    { iconClass: "fa-solid fa-check", title: "Lợi ích 3", description: "Mô tả ngắn gọn về lợi ích 3 mà tính năng mang lại cho người dùng." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Header />
      
      <main className="flex-1 overflow-hidden">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32 relative">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-50/50 blur-[120px] pointer-events-none -z-10"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="w-full md:w-1/2 space-y-8"
            >
              <motion.div variants={fadeUpVariant} className="inline-block px-3 py-1 bg-blue-50 text-blue-600 font-semibold text-sm rounded-full">
                Khám phá
              </motion.div>
              <motion.h1 variants={fadeUpVariant} className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                {headline}
              </motion.h1>
              <motion.p variants={fadeUpVariant} className="text-xl text-gray-600 leading-relaxed">
                {description}
              </motion.p>
              <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link 
                  to="/registration" 
                  className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg text-center hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl active:scale-95"
                >
                  Bắt đầu miễn phí
                </Link>
                <button className="px-8 py-4 bg-white text-gray-800 border-2 border-gray-200 rounded-full font-bold text-lg hover:border-gray-300 hover:bg-gray-50 transition-colors">
                  Tìm hiểu thêm
                </button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="w-full md:w-1/2 relative"
            >
              {content?.heroImageUrl ? (
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
                  <img src={content.heroImageUrl} alt={headline} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent"></div>
                </div>
              ) : (
                <div className="w-full aspect-[4/3] bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-8 text-center relative overflow-hidden group">
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl opacity-20 transition-all group-hover:scale-150 ${colorClass.split(" ")[0]}`}></div>
                  <div className={`w-24 h-24 rounded-2xl flex items-center justify-center shadow-sm mb-6 z-10 transition-transform group-hover:scale-110 ${colorClass}`}>
                     <i className={`${iconClass} text-5xl`}></i>
                  </div>
                  <p className="font-bold text-gray-700 z-10 text-xl">{title}</p>
                  <p className="text-sm text-gray-500 mt-2 z-10">Mô phỏng giao diện minh họa</p>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Benefits/Details Section */}
        <section className="bg-stone-50 py-24 border-t border-gray-100">
          <div className="container mx-auto px-4 text-center max-w-4xl space-y-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900"
            >
              Tại sao chọn {title}?
            </motion.h2>
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {benefits.map((b, idx) => (
                <motion.div key={idx} variants={fadeUpVariant} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-shadow group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${colorClass}`}>
                    <i className={`${b.iconClass} text-xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{b.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {b.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Detailed Sections (Zig-Zag Layout) */}
        {content?.detailedSections && content.detailedSections.length > 0 && (
          <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl space-y-32">
              {content.detailedSections.map((section, idx) => {
                const isRight = section.imagePosition === 'right';
                return (
                  <div key={idx} className={`flex flex-col gap-16 items-center ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isRight ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full md:w-1/2 space-y-6"
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${colorClass}`}>
                        <i className={`${section.iconClass} text-2xl`}></i>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                        {section.title}
                      </h3>
                      <p className="text-xl text-gray-600 leading-relaxed">
                        {section.description}
                      </p>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: isRight ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                      className="w-full md:w-1/2"
                    >
                      <div className="aspect-[4/3] rounded-3xl bg-gray-50 border border-gray-100 shadow-xl overflow-hidden relative group">
                         {section.imageUrl ? (
                           <img src={section.imageUrl} alt={section.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                         ) : (
                           <>
                             <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-gray-50 opacity-50"></div>
                             <div className="absolute inset-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                <div className="w-1/3 h-4 bg-gray-200 rounded mb-6"></div>
                                <div className="space-y-3">
                                  <div className="w-full h-3 bg-gray-100 rounded"></div>
                                  <div className="w-5/6 h-3 bg-gray-100 rounded"></div>
                                  <div className="w-4/6 h-3 bg-gray-100 rounded"></div>
                                </div>
                             </div>
                           </>
                         )}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Metrics Section */}
        {content?.metrics && content.metrics.length > 0 && (
          <section className="py-16 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-5xl">
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100"
              >
                {content.metrics.map((m, idx) => (
                  <motion.div key={idx} variants={{ hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1 } }} className="text-center px-4">
                    <div className={`text-4xl md:text-5xl font-black mb-2 ${colorClass.split(" ")[1]}`}>{m.value}</div>
                    <div className="text-gray-500 font-medium">{m.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* How It Works Section */}
        {content?.howItWorks && content.howItWorks.length > 0 && (
          <section className="py-24 bg-stone-50 border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-5xl">
              <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold text-center mb-16">Cách hoạt động</motion.h2>
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
              >
                <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200 z-0"></div>
                {content.howItWorks.map((step, idx) => (
                  <motion.div key={idx} variants={fadeUpVariant} className="relative z-10 flex flex-col items-center text-center">
                    <div className={`w-24 h-24 rounded-full bg-white border-4 border-gray-50 shadow-xl flex items-center justify-center mb-6 ${colorClass.split(" ")[1]}`}>
                      <i className={`${step.iconClass} text-3xl`}></i>
                    </div>
                    <div className="text-sm font-bold text-gray-400 mb-2">BƯỚC {step.step}</div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Bento Box Layout */}
        {content?.bentoBoxes && content.bentoBoxes.length > 0 && (
          <section className="py-24 bg-gray-900 text-white">
            <div className="container mx-auto px-4 max-w-6xl">
              <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold text-center mb-16">Tính năng toàn diện</motion.h2>
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
              >
                {content.bentoBoxes.map((box, idx) => (
                  <motion.div key={idx} variants={fadeUpVariant} className={`relative overflow-hidden rounded-3xl bg-gray-800 p-8 hover:bg-gray-700 transition-colors group ${box.colSpan === 2 ? 'md:col-span-2' : ''}`}>
                    {box.imageUrl && (
                       <div className="absolute right-0 bottom-0 w-2/3 h-2/3 opacity-30 group-hover:opacity-60 transition-opacity">
                          <img src={box.imageUrl} className="w-full h-full object-cover rounded-tl-2xl" alt="" />
                       </div>
                    )}
                    <div className="relative z-10 flex flex-col h-full">
                      <i className={`${box.iconClass} text-4xl mb-6 ${colorClass.split(" ")[1]}`}></i>
                      <h3 className="text-2xl font-bold mb-3">{box.title}</h3>
                      <p className="text-gray-400 max-w-md">{box.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Use Cases */}
        {content?.useCases && content.useCases.length > 0 && (
          <section className="py-24 bg-stone-50 border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-6xl">
              <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold text-center mb-16">Được thiết kế cho mọi đội ngũ</motion.h2>
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {content.useCases.map((uc, idx) => (
                  <motion.div key={idx} variants={fadeUpVariant} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-2 transition-transform">
                    <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 ${colorClass.split(" ")[1]}`}>
                       <i className={`${uc.iconClass} text-xl`}></i>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{uc.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{uc.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Testimonial Section */}
        {content?.testimonial && (
          <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
            <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
              <motion.i 
                initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                className="fa-solid fa-quote-left text-5xl text-gray-700 mb-8 inline-block"
              ></motion.i>
              <motion.blockquote 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                className="text-2xl md:text-4xl font-medium leading-relaxed mb-12"
              >
                "{content.testimonial.quote}"
              </motion.blockquote>
              <motion.div 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-gray-700 mb-4 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                  {content.testimonial.author.charAt(0)}
                </div>
                <div className="font-bold text-xl">{content.testimonial.author}</div>
                <div className="text-gray-400">{content.testimonial.role}</div>
              </motion.div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {content?.faq && content.faq.length > 0 && (
          <section className="py-24 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-3xl">
              <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16">
                Câu hỏi thường gặp
              </motion.h2>
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {content.faq.map((faq, idx) => (
                  <motion.div key={idx} variants={fadeUpVariant} className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-gray-200 transition-colors">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start gap-4">
                      <i className="fa-solid fa-circle-question text-blue-600 mt-1"></i>
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed pl-9">
                      {faq.answer}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Call to Action */}
        <section className="py-24 bg-blue-600 text-white relative overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="container mx-auto px-4 text-center max-w-3xl space-y-8 relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Sẵn sàng để bắt đầu?
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Trải nghiệm ngay tính năng {title} cùng hàng chục công cụ mạnh mẽ khác trên MoreNote. Đăng ký tài khoản miễn phí trọn đời.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/registration" 
                className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-gray-50 transition-colors shadow-xl hover:-translate-y-1"
              >
                Đăng ký miễn phí
              </Link>
              <Link 
                to="/plan" 
                className="px-8 py-4 bg-transparent border-2 border-blue-400 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-colors hover:-translate-y-1"
              >
                Xem bảng giá
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturePage;
