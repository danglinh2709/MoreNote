import React from 'react';

const EnterpriseTestimonial: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-zinc-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
        <i className="fa-solid fa-quote-left text-5xl md:text-6xl text-zinc-700 mb-10"></i>
        <h3 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-14">
          "Kể từ khi sử dụng MoreNote Enterprise, tốc độ chia sẻ tài liệu và lên ý tưởng của đội ngũ chúng tôi tăng lên gấp 3 lần. AI thật sự là một cuộc cách mạng."
        </h3>
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="w-20 h-20 rounded-full bg-zinc-700 overflow-hidden shadow-xl border-2 border-zinc-800">
            <img src="https://i.pravatar.cc/150?img=68" alt="CEO" className="w-full h-full object-cover" />
          </div>
          <div className="text-center">
            <p className="font-bold text-xl">Alex Nguyen</p>
            <p className="text-zinc-400 font-medium">Giám đốc Vận hành, TechNova</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default EnterpriseTestimonial;
