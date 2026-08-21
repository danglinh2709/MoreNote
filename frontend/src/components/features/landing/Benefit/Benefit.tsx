import React from "react";
import { useNavigate } from "react-router-dom";
import { landingData } from "@/constants/landingData";

const Benefit: React.FC = () => {
  const navigate = useNavigate();
  const { benefit } = landingData;

  return (
    <section className="bg-gray-50 py-16 md:py-24 font-sans border-y border-gray-100">
      <div className="container mx-auto px-4">
        {/* Assessment Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 mb-16 text-center md:text-left">
          <div className="max-w-md">
            <p className="text-gray-600 font-medium leading-relaxed">
              {benefit.trustText}
            </p>
          </div>
          <div className="flex items-center gap-12">
            <div className="space-y-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-bold text-gray-900">{benefit.rating}</span>
                <span className="text-gray-400 text-sm">/ 5</span>
              </div>
              <div className="text-yellow-400 text-xs flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <i key={s} className="fa-solid fa-star"></i>
                ))}
              </div>
              <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">{benefit.ratingsCount}</p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-bold text-gray-900">{benefit.downloads}+</span>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider leading-tight">
                {benefit.downloadsText.split(' ').slice(0, 2).join(' ')}<br/>
                {benefit.downloadsText.split(' ').slice(2).join(' ')}
              </p>
            </div>
          </div>
        </div>

        {/* General Content */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <p className="text-xl text-gray-600 leading-relaxed italic border-l-4 border-blue-600 pl-8 inline-block text-left">
            "{benefit.generalContent}"
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              {benefit.whyTitle}
              <span className="text-blue-600"> {benefit.whyTitleSpan} </span>!?
            </h2>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 group">
              <img 
                src="/imglist/MoreNOTE.png" 
                alt="MoreNote Showcase" 
                className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefit.items.map((item, index) => (
              <div 
                key={index} 
                className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <i className={`${item.icon} text-xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <button 
            onClick={() => navigate("/registration")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95"
          >
            {benefit.cta}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Benefit;
