import React from "react";
import { whyPageData } from "@/constants/whyPageData";

const WhyReasons: React.FC = () => {
  const { features } = whyPageData;

  return (
    <div className="bg-white font-sans">
      {features.map((feature, index) => (
        <section 
          key={feature.id} 
          className={`py-20 md:py-32 ${index % 2 === 0 ? "bg-stone-50" : "bg-white"}`}
        >
          <div className={`container mx-auto px-4 flex flex-col items-center gap-16 ${index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"}`}>
            <div className="flex-1 space-y-6">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs font-black tracking-widest uppercase">
                {feature.tag}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                {feature.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                {feature.description}
              </p>
              <div className="pt-4">
                <a 
                  href="#" 
                  className="inline-flex items-center space-x-2 text-gray-900 font-bold border-b-2 border-gray-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all group"
                >
                  <span>{feature.cta}</span>
                  <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-2xl relative group">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-gray-100 transition-transform duration-500 group-hover:-translate-y-2">
                <img src={feature.image} alt={feature.title} className="w-full h-auto" />
              </div>
              <div className="absolute -inset-4 bg-gray-200/50 rounded-2xl -z-10 transform rotate-1"></div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default WhyReasons;
