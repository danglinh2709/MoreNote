import React from "react";
import { landingData } from "@/constants/landingData";

const Privacy: React.FC = () => {
  const { privacy } = landingData;

  return (
    <section className="bg-white py-16 md:py-24 font-sans">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {privacy.title}
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            {privacy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {privacy.items.map((item, idx) => (
            <div 
              key={idx} 
              className="group p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-300 flex items-start space-x-6"
            >
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:rotate-6">
                <i className={item.icon}></i>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 text-blue-600 font-bold hover:underline cursor-pointer group">
            <span>Learn more about our security standards</span>
            <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Privacy;
