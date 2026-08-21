import React from "react";
import { useNavigate } from "react-router-dom";
import { landingData } from "@/constants/landingData";

const Introduction: React.FC = () => {
  const navigate = useNavigate();
  const { introduction } = landingData;

  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden font-sans">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Left Content */}
        <div className="flex-1 space-y-8 animate-in slide-in-from-left duration-700">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            {introduction.title} {" "}
            <span className="text-blue-600 block md:inline underline decoration-blue-200 decoration-8 underline-offset-4">
              {introduction.titleSpan}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
            {introduction.content}
          </p>
          <div className="pt-4">
            <button 
              onClick={() => navigate("/registration")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95"
            >
              {introduction.cta}
            </button>
          </div>
          
          <div className="flex items-center space-x-4 text-gray-400">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium">Joined by 10,000+ creators</p>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 relative animate-in slide-in-from-right duration-700">
          <div className="relative z-10 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 bg-white">
            <img 
              src="/imglist/classnotes-template.webp" 
              alt="MoreNote Editor Template" 
              className="w-full h-auto transform hover:scale-105 transition-transform duration-500"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
