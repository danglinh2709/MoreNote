import React from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

const PlanPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
          Your Productivity Plans
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Manage your subscriptions and choose the best plan for your needs.
        </p>
        
        {/* Simple Pricing Grid placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          {['Free', 'Personal', 'Professional'].map((plan) => (
            <div key={plan} className="p-10 rounded-[2rem] bg-stone-50 border border-gray-100 space-y-6 hover:shadow-2xl transition-all">
              <h3 className="text-2xl font-bold text-gray-800">{plan}</h3>
              <div className="text-4xl font-black text-gray-900">$0<span className="text-sm font-medium text-gray-400">/mo</span></div>
              <ul className="space-y-3 text-sm text-gray-500 text-left">
                 <li className="flex items-center space-x-2"><i className="fa-solid fa-check text-green-500"></i> <span>Core features</span></li>
                 <li className="flex items-center space-x-2"><i className="fa-solid fa-check text-green-500"></i> <span>Cloud sync</span></li>
              </ul>
              <button className="w-full py-3 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-colors">Select Plan</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlanPage;
