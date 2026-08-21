import React from "react";
import { enterpriseData } from "@/constants/enterpriseData";

const EnterpriseBenefits: React.FC = () => {
  const { benefits } = enterpriseData;

  return (
    <section className="bg-white py-20 md:py-32 font-sans overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            {benefits.title}
          </h1>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {benefits.items.map((benefit, index) => (
            <div 
              key={index} 
              className="group p-10 bg-gray-50 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 border border-transparent hover:border-blue-50"
            >
              <div className="w-16 h-16 rounded-3xl bg-white shadow-sm flex items-center justify-center text-blue-600 text-3xl mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <i className={benefit.icon}></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseBenefits;
