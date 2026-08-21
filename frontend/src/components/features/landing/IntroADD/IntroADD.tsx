import React from "react";
import { landingData } from "@/constants/landingData";
import Button from "@/components/ui/Button";

const IntroADD: React.FC = () => {
  const { introADD } = landingData;

  return (
    <section className="bg-blue-600 py-20 md:py-32 font-sans relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white space-y-10">
        <div className="space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
            {introADD.title}
          </h2>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
            {introADD.description}
          </p>
        </div>

        <div className="max-w-md mx-auto relative group">
          <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-full border border-white/20">
            <input 
              type="email" 
              placeholder={introADD.placeholder}
              className="flex-1 bg-transparent px-6 py-3 text-white placeholder:text-blue-100 outline-none w-full"
            />
            <Button 
              variant="white"
              type="submit"
              className="!rounded-xl sm:!rounded-full px-8 py-3"
            >
              {introADD.buttonText}
            </Button>
          </div>
          <div className="absolute -inset-1 bg-white/20 blur opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></div>
        </div>
        
        <p className="text-blue-200 text-sm">
          No spam. Only product updates and tips. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default IntroADD;
