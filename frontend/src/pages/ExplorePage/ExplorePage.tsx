import React from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

const ExplorePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
          Explore MoreNote
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Discover new tasks, ideas, or inspirations here. This page is currently under development.
        </p>
        <div className="pt-12">
          <div className="w-full max-w-lg mx-auto aspect-video rounded-3xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300">
             <i className="fa-solid fa-compass text-6xl animate-pulse"></i>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ExplorePage;
