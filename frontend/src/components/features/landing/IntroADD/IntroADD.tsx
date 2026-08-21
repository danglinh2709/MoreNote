import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

const IntroADD: React.FC = () => {
  return (
    <section className="py-32 bg-blue-600 text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      <div className="container mx-auto px-4 max-w-4xl space-y-10 relative z-10">
        <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
          Sẵn sàng trải nghiệm<br/> cách ghi chú mới?
        </h2>
        <p className="text-xl md:text-2xl text-blue-100 font-medium">
          Đăng ký miễn phí trọn đời. Không cần thẻ tín dụng.
        </p>
        <div className="pt-8">
          <Link to={ROUTES.REGISTRATION}>
            <button className="px-12 h-16 bg-white text-blue-600 font-black text-xl rounded-2xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Tạo tài khoản ngay
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};
export default IntroADD;
