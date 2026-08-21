import React from 'react';

const Customer: React.FC = () => {
  return (
    <section className="py-16 bg-white overflow-hidden border-b border-zinc-100">
      <div className="container mx-auto px-4 text-center mb-8">
        <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
          Lựa chọn hàng đầu của hơn 100,000+ cá nhân và tổ chức
        </p>
      </div>
      
      {/* Marquee effect */}
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee flex whitespace-nowrap opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
          {[1,2,3,4].map(i => (
            <React.Fragment key={i}>
              <i className="fa-brands fa-google text-5xl mx-12"></i>
              <i className="fa-brands fa-microsoft text-5xl mx-12"></i>
              <i className="fa-brands fa-amazon text-5xl mx-12"></i>
              <i className="fa-brands fa-slack text-5xl mx-12"></i>
              <i className="fa-brands fa-figma text-5xl mx-12"></i>
              <i className="fa-brands fa-stripe text-5xl mx-12"></i>
              <i className="fa-brands fa-github text-5xl mx-12"></i>
              <i className="fa-brands fa-apple text-5xl mx-12"></i>
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};
export default Customer;
