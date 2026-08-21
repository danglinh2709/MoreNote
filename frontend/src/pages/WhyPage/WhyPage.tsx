import React from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import WhyHero from "@/components/features/why/WhyHero";
import WhyReasons from "@/components/features/why/WhyReasons";
import WhyValueGrid from "@/components/features/why/WhyValueGrid";
import EnterpriseCTA from "@/components/features/enterprise/EnterpriseCTA";

const WhyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main>
        <WhyHero />
        <WhyReasons />
        <WhyValueGrid />
        <EnterpriseCTA />
      </main>
      <Footer />
    </div>
  );
};

export default WhyPage;
