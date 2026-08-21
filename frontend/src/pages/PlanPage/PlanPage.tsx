import React, { useState } from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Free",
    description: "Perfect for getting started and organizing your thoughts.",
    price: { monthly: 0, annually: 0 },
    features: [
      "Up to 50 notes",
      "Basic AI formatting",
      "Cloud sync (1 device)",
      "Standard support"
    ],
    buttonText: "Get Started for Free",
    popular: false,
  },
  {
    name: "Personal Pro",
    description: "Unlock the full power of AI and seamless productivity.",
    price: { monthly: 8, annually: 6 },
    features: [
      "Unlimited notes & blocks",
      "Advanced AI writer & summaries",
      "Cloud sync (Unlimited devices)",
      "Priority 24/7 support",
      "Version history (30 days)"
    ],
    buttonText: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Business",
    description: "Designed for teams to collaborate securely and efficiently.",
    price: { monthly: 15, annually: 12 },
    features: [
      "Everything in Pro, plus:",
      "Real-time team collaboration",
      "Admin & security controls",
      "Custom branding",
      "Dedicated success manager"
    ],
    buttonText: "Contact Sales",
    popular: false,
  }
];

const PlanPage: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden flex flex-col">
      <Header />
      
      <main className="flex-grow flex flex-col items-center pt-24 pb-32 px-4 sm:px-6 lg:px-8 relative">
        {/* Background blobs */}
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-blue-50/50 to-white pointer-events-none -z-10"></div>
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-6"
        >
          <h1 className="text-5xl md:text-6xl font-black text-zinc-900 tracking-tight leading-tight">
            Simple, transparent pricing.
          </h1>
          <p className="text-xl text-zinc-500 font-medium">
            Choose the perfect plan for you or your team. Upgrade, downgrade, or cancel anytime.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <span className={`text-sm font-bold transition-colors ${!isAnnual ? 'text-zinc-900' : 'text-zinc-400'}`}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-16 h-8 rounded-full bg-zinc-200 p-1 cursor-pointer hover:bg-zinc-300 transition-colors"
          >
            <motion.div 
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="w-6 h-6 rounded-full bg-white shadow-md"
              style={{ x: isAnnual ? 32 : 0 }}
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold transition-colors ${isAnnual ? 'text-zinc-900' : 'text-zinc-400'}`}>Annually</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-widest">
              Save 20%
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="mt-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 w-full px-4 lg:px-8">
          {plans.map((plan, idx) => (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
              className={`relative flex flex-col p-8 md:p-10 rounded-[2.5rem] transition-all duration-300 ${
                plan.popular 
                  ? 'bg-zinc-900 text-white shadow-2xl lg:scale-105 border border-zinc-800 z-20' 
                  : 'bg-white text-zinc-900 border border-zinc-200 shadow-xl shadow-zinc-200/50 hover:shadow-2xl z-10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-black uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="space-y-4 flex-grow">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className={`text-sm font-medium ${plan.popular ? 'text-zinc-400' : 'text-zinc-500'} min-h-[40px]`}>
                  {plan.description}
                </p>
                
                <div className="py-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black tracking-tight">
                      ${isAnnual ? plan.price.annually : plan.price.monthly}
                    </span>
                    <span className={`text-lg font-bold ${plan.popular ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      /mo
                    </span>
                  </div>
                  {isAnnual && plan.price.annually > 0 && (
                    <p className={`text-sm mt-1 font-medium ${plan.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      Billed ${plan.price.annually * 12} yearly
                    </p>
                  )}
                  {(!isAnnual || plan.price.annually === 0) && (
                    <p className="text-sm mt-1 font-medium text-transparent select-none">
                      Spacer
                    </p>
                  )}
                </div>

                <ul className="space-y-4 pt-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? 'bg-zinc-800 text-blue-400' : 'bg-blue-50 text-blue-600'
                      }`}>
                        <i className="fa-solid fa-check text-[10px]"></i>
                      </div>
                      <span className={`text-sm font-semibold ${plan.popular ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-10">
                <button 
                  className={`w-full h-14 rounded-2xl text-base font-bold transition-all active:scale-95 ${
                    plan.popular
                      ? 'bg-white text-zinc-900 hover:bg-zinc-100 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-md hover:shadow-lg'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PlanPage;
