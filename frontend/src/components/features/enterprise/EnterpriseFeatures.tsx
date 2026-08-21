import React from "react";
import { enterpriseData } from "@/constants/enterpriseData";

const EnterpriseFeatures: React.FC = () => {
  const { features } = enterpriseData;
  return (
    <section className="bg-white font-sans overflow-hidden">
      {features.map((feature, index) => (
        <div 
          key={index} 
          className={`py-20 md:py-32 ${index % 2 !== 0 ? "bg-gray-50/50" : "bg-white"}`}
        >
          <div className={`container mx-auto px-4 flex flex-col items-center gap-16 lg:gap-32 ${feature.reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
            <div className="flex-1 space-y-8 animate-in fade-in duration-700">
              <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                {feature.title}
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                {feature.description}
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200"></div>
                  ))}
                </div>
                <span className="text-gray-400 font-medium">Trusted by leading teams</span>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-3xl relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-3xl border border-gray-100 transform hover:scale-[1.02] transition-transform duration-700">
                <img src={feature.image} alt={feature.title} className="w-full h-auto" />
              </div>
              {/* Decorative Backdrops */}
              <div className="absolute -top-10 -right-10 w-full h-full bg-blue-100 rounded-3xl -z-10 translate-x-4 translate-y-4"></div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default EnterpriseFeatures;
