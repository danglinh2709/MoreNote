import React from "react";
import { Link } from "react-router-dom";
import { enterpriseData } from "@/constants/enterpriseData";

const EnterpriseCTA: React.FC = () => {
  const { cta } = enterpriseData;
  return (
    <section className="bg-blue-600 py-20 md:py-32 font-sans relative overflow-hidden text-center text-white">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 p-10 opacity-10 blur-2xl">
        <div className="w-96 h-96 bg-white rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 space-y-10">
        <div className="space-y-6 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">
            {cta.title}
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 font-medium">
            {cta.subtitle}
          </p>
        </div>
        
        <div className="pt-4">
          <Link 
            to="/registration" 
            className="bg-white text-blue-600 px-12 py-5 rounded-full font-black text-xl shadow-2xl hover:shadow-blue-900/20 hover:-translate-y-1 transition-all inline-block active:scale-95"
          >
            {cta.button}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseCTA;
