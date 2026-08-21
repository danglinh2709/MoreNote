import React from 'react';

const EnterpriseLogos: React.FC = () => {
  return (
    <section className="py-12 bg-white border-b border-zinc-100 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-10">
          Được tin dùng bởi hơn 10,000+ đội nhóm trên toàn cầu
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 grayscale">
          <i className="fa-brands fa-google text-4xl hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"></i>
          <i className="fa-brands fa-microsoft text-4xl hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"></i>
          <i className="fa-brands fa-amazon text-4xl hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"></i>
          <i className="fa-brands fa-slack text-4xl hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"></i>
          <i className="fa-brands fa-figma text-4xl hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"></i>
          <i className="fa-brands fa-stripe text-4xl hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"></i>
        </div>
      </div>
    </section>
  );
};
export default EnterpriseLogos;
