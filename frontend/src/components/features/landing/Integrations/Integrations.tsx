import React from 'react';

const Integrations: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y border-zinc-100 overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-4xl font-black text-zinc-900 tracking-tight mb-6">Kết nối mượt mà với Hệ sinh thái của bạn</h2>
        <p className="text-xl text-zinc-500 font-medium mb-16">Nhúng Google Drive, xem trước Figma, hoặc nhận thông báo qua Slack. Tất cả nằm trong một giao diện duy nhất.</p>
        
        <div className="relative flex justify-center items-center h-64 mt-10">
           {/* Center Logo */}
           <div className="w-24 h-24 rounded-3xl bg-zinc-900 shadow-2xl z-20 flex items-center justify-center relative">
              <i className="fa-solid fa-layer-group text-4xl text-white"></i>
              <div className="absolute inset-0 rounded-3xl border-4 border-blue-500/30 animate-ping"></div>
           </div>
           
           {/* Connecting Lines & Logos */}
           <div className="absolute inset-0 flex items-center justify-center">
              {/* Top Left */}
              <div className="absolute top-0 left-10 md:left-32 w-16 h-16 rounded-2xl bg-white border border-zinc-200 shadow-lg flex items-center justify-center animate-bounce" style={{animationDelay: '0s', animationDuration: '3s'}}>
                <i className="fa-brands fa-slack text-3xl text-purple-600"></i>
              </div>
              {/* Top Right */}
              <div className="absolute top-4 right-10 md:right-32 w-16 h-16 rounded-2xl bg-white border border-zinc-200 shadow-lg flex items-center justify-center animate-bounce" style={{animationDelay: '1s', animationDuration: '3.5s'}}>
                <i className="fa-brands fa-figma text-3xl text-pink-500"></i>
              </div>
              {/* Bottom Left */}
              <div className="absolute bottom-4 left-20 md:left-40 w-16 h-16 rounded-2xl bg-white border border-zinc-200 shadow-lg flex items-center justify-center animate-bounce" style={{animationDelay: '0.5s', animationDuration: '4s'}}>
                <i className="fa-brands fa-google-drive text-3xl text-blue-500"></i>
              </div>
              {/* Bottom Right */}
              <div className="absolute bottom-0 right-20 md:right-40 w-16 h-16 rounded-2xl bg-white border border-zinc-200 shadow-lg flex items-center justify-center animate-bounce" style={{animationDelay: '1.5s', animationDuration: '2.5s'}}>
                <i className="fa-brands fa-github text-3xl text-zinc-800"></i>
              </div>

              {/* Fake SVG lines to center */}
              <svg className="absolute w-full h-full opacity-20 -z-10" pointerEvents="none">
                 <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5"/>
                 <line x1="80%" y1="25%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5"/>
                 <line x1="25%" y1="80%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5"/>
                 <line x1="75%" y1="80%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5"/>
              </svg>
           </div>
        </div>
      </div>
    </section>
  );
};
export default Integrations;
