import React from "react";
import { whyPageData } from "@/constants/whyPageData";

const WhyValueGrid: React.FC = () => {
  const { grid } = whyPageData;
  const iconColors = [
    "text-blue-500 bg-blue-50", 
    "text-purple-500 bg-purple-50", 
    "text-green-500 bg-green-50", 
    "text-yellow-500 bg-yellow-50"
  ];

  return (
    <section className="bg-white py-20 md:py-32 font-sans border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{grid.title}</h2>
          <div className="w-20 h-1.5 bg-green-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {grid.items.map((item, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-gray-100 group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-all group-hover:scale-110 group-hover:rotate-6 ${iconColors[index % iconColors.length]}`}>
                <i className={item.icon}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyValueGrid;
