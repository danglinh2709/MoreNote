import React from "react";
import { Link } from "react-router-dom";
import { whyPageData } from "@/constants/whyPageData";

const WhyHero: React.FC = () => {
  const { hero } = whyPageData;
  return (
    <section className="relative bg-white py-24 md:py-32 overflow-hidden font-sans">
      {/* Abstract Background Blobs */}
      <div className="absolute top-0 -left-20 w-80 h-80 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-0 -right-20 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight max-w-4xl mx-auto">
          {hero.title}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          {hero.subtitle}
        </p>
        <div className="pt-8">
          <Link 
            to="/registration" 
            className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-green-100 hover:shadow-green-200 hover:-translate-y-1 transition-all inline-block"
          >
            {hero.cta}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyHero;
