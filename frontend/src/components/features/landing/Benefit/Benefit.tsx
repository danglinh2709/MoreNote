import React from 'react';

const Benefit: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b border-zinc-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-zinc-900 tracking-tight">Tại sao chọn MoreNote?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100 hover:shadow-xl transition-all group">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-cloud-arrow-up text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Đồng bộ đa nền tảng</h3>
            <p className="text-zinc-600 font-medium">Bắt đầu viết trên máy tính, hoàn thiện trên điện thoại. Mọi thứ được đồng bộ tức thì trên mọi thiết bị.</p>
          </div>

          <div className="bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100 hover:shadow-xl transition-all group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-people-group text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Cộng tác thời gian thực</h3>
            <p className="text-zinc-600 font-medium">Cùng nhau chỉnh sửa một tài liệu. Thấy rõ con trỏ chuột của đồng nghiệp đang gõ chữ ngay lập tức.</p>
          </div>

          <div className="bg-purple-50/50 rounded-3xl p-8 border border-purple-100 hover:shadow-xl transition-all group">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-palette text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">Tùy biến không giới hạn</h3>
            <p className="text-zinc-600 font-medium">Kho thư viện Template khổng lồ. Từ giáo án, kế hoạch dự án đến nhật ký cá nhân.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Benefit;
