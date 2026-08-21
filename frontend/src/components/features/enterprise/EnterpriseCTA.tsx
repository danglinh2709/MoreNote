import React from 'react';

const EnterpriseCTA: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white text-center">
      <div className="container mx-auto px-4 max-w-4xl space-y-10">
        <h2 className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tight leading-tight">
          Sẵn sàng nâng tầm đội ngũ của bạn?
        </h2>
        <p className="text-xl text-zinc-500 font-medium max-w-2xl mx-auto">
          Liên hệ với chuyên gia của chúng tôi để được tư vấn gói giải pháp phù hợp nhất cho quy mô công ty bạn. Khởi tạo Không gian làm việc chung trong vòng chưa đầy 5 phút.
        </p>
        <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-10 h-14 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-zinc-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
            Liên hệ Kinh doanh
          </button>
          <button className="px-10 h-14 bg-white text-zinc-900 border border-zinc-200 font-bold rounded-2xl hover:bg-zinc-50 transition-all shadow-sm hover:shadow-md">
            Xem Bảng giá
          </button>
        </div>
      </div>
    </section>
  );
};
export default EnterpriseCTA;
