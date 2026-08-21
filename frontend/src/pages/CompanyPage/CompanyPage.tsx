import React from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import EnterpriseHero from "@/components/features/enterprise/EnterpriseHero";
import EnterpriseBenefits from "@/components/features/enterprise/EnterpriseBenefits";
import EnterpriseFeatures from "@/components/features/enterprise/EnterpriseFeatures";
import EnterpriseCTA from "@/components/features/enterprise/EnterpriseCTA";

const CompanyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <EnterpriseHero />
        <EnterpriseBenefits />
        <EnterpriseFeatures />
        <EnterpriseCTA />
      </main>
      <Footer />
    </div>
  );
};

export default CompanyPage;
