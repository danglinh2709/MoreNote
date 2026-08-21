import React from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import EnterpriseHero from "@/components/features/enterprise/EnterpriseHero";
import EnterpriseLogos from "@/components/features/enterprise/EnterpriseLogos";
import EnterpriseFeatures from "@/components/features/enterprise/EnterpriseFeatures";
import EnterpriseTestimonial from "@/components/features/enterprise/EnterpriseTestimonial";
import EnterpriseCTA from "@/components/features/enterprise/EnterpriseCTA";

const CompanyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main>
        <EnterpriseHero />
        <EnterpriseLogos />
        <EnterpriseFeatures />
        <EnterpriseTestimonial />
        <EnterpriseCTA />
      </main>
      <Footer />
    </div>
  );
};

export default CompanyPage;
