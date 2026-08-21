import React from "react";
import { landingData } from "@/constants/landingData";

const Customer: React.FC = () => {
  const { customer } = landingData;

  return (
    <section className="bg-white py-20 md:py-32 font-sans">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 max-w-2xl mx-auto">
            {customer.title}
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {customer.items.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-2xl hover:border-blue-100 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="text-yellow-400 flex space-x-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <i key={i} className="fa-solid fa-star text-sm"></i>
                  ))}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed italic">
                    "{item.comment}"
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center space-x-4 pt-8 border-t border-gray-50">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img src={item.user.avatar} alt={item.user.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.user.name}</h4>
                  <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Verified User</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Customer;
