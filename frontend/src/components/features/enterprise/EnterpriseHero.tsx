import React from "react";
import { Link } from "react-router-dom";
import { enterpriseData } from "@/constants/enterpriseData";

const EnterpriseHero: React.FC = () => {
  const { hero } = enterpriseData;
  return (
    <section className="bg-gray-900 py-24 md:py-40 font-sans relative overflow-hidden">
      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.15),transparent)] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl space-y-8 animate-in slide-in-from-left duration-700">
          <h1 className="text-4xl md:text-7xl font-black text-white leading-tight">
            {hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl leading-relaxed">
            {hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Link 
              to="/registration" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-blue-900/20 hover:-translate-y-1 transition-all text-center"
            >
              {hero.primaryCTA}
            </Link>
            <a 
              href="#" 
              className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-4 rounded-full font-bold text-lg backdrop-blur-sm transition-all text-center"
            >
              {hero.secondaryCTA}
            </a>
          </div>
        </div>
      </div>

      {/* Background visual element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 hidden lg:block opacity-20">
        <div className="w-[800px] h-[800px] border-[40px] border-blue-600/30 rounded-full"></div>
      </div>
    </section>
  );
};

export default EnterpriseHero;
