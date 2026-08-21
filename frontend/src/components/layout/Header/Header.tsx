import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { commonData } from "@/constants/commonData";

const Header: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [openDown, setOpenDown] = useState(false);
  const navigate = useNavigate();
  const { header } = commonData;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm font-sans">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-1 group">
          <span className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
            {header.logo.first}
          </span>
          <span className="text-2xl font-bold text-blue-600">
            {header.logo.second}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/why" 
            className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
          >
            {header.links.why}
          </Link>

          {/* Dropdown */}
          <div
            className="relative group h-16 flex items-center"
            onMouseEnter={() => setOpenDown(true)}
            onMouseLeave={() => setOpenDown(false)}
          >
            <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 font-medium transition-colors cursor-pointer">
              <span>{header.links.explore}</span>
              <i className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-200 ${openDown ? 'rotate-180' : ''}`}></i>
            </button>

            {openDown && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[700px] bg-white border border-gray-100 shadow-xl rounded-2xl p-10 grid grid-cols-2 gap-x-16 gap-y-10 animate-in fade-in slide-in-from-top-2 duration-200">
                {Object.entries(header.dropdown).map(([key, section]) => (
                  <div key={key} className="space-y-4">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx}>
                          <Link 
                            to={`/explore/${item.slug}`} 
                            className="text-gray-600 hover:text-blue-600 transition-colors text-base"
                            onClick={() => setOpenDown(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link 
            to="/plan" 
            className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
          >
            {header.links.plan}
          </Link>
          <Link 
            to="/company" 
            className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
          >
            {header.links.enterprise}
          </Link>
        </nav>

        {/* CTA Button */}
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          {header.links.getStarted}
        </button>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-300"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {header.modal.title}
              </h2>
              <p className="text-gray-500">
                {header.modal.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {header.modal.options.map((option, idx) => (
                <button 
                  key={idx} 
                  onClick={() => navigate("/registration")}
                  className="w-full group flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <i className={option.icon}></i>
                    </div>
                    <span className="font-semibold text-gray-700 group-hover:text-blue-700">
                      {option.text}
                    </span>
                  </div>
                  <i className="fa-solid fa-arrow-right text-gray-300 group-hover:text-blue-600 transition-colors"></i>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
