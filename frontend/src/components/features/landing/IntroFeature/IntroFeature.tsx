import React from "react";
import { useNavigate } from "react-router-dom";
import { landingData } from "@/constants/landingData";
import { ROUTES } from "@/constants/routes";
import Button from "@/components/ui/Button";
import CustomImage from "@/components/ui/CustomImage";

const IntroFeature: React.FC = () => {
  const navigate = useNavigate();
  const { introFeature } = landingData;

  return (
    <section className="bg-gray-900 py-20 md:py-32 font-sans overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="flex-1 space-y-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              {introFeature.title.split('. ').map((part, i) => (
                <span key={i} className="block">{part}</span>
              ))}
            </h2>
            
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed max-w-xl">
              <p>{introFeature.description}</p>
              <p>{introFeature.content}</p>
            </div>

            <Button 
              size="lg"
              variant="white"
              onClick={() => navigate(ROUTES.REGISTRATION)}
            >
              {introFeature.cta}
            </Button>
          </div>

          {/* Right Content */}
          <div className="flex-1 relative">
            <CustomImage 
              src={introFeature.image} 
              alt="Feature Illustration" 
              containerClassName="relative z-10 rounded-2xl border border-white/10 shadow-3xl transform rotate-2 hover:rotate-0 transition-transform duration-500"
            />
            {/* Ambient Light Effect */}
            <div className="absolute -inset-10 bg-blue-500/20 blur-3xl rounded-full opacity-30 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroFeature;
