import React, { useState } from 'react';

const faqs = [
  {
    q: "Dữ liệu của tôi có bị AI đọc và sử dụng không?",
    a: "Hoàn toàn Không. Dữ liệu của bạn được mã hóa và chỉ dùng cho ngữ cảnh tìm kiếm cá nhân của riêng bạn. Chúng tôi cam kết không sử dụng bất kỳ ghi chú nào của người dùng để huấn luyện mô hình ngôn ngữ lớn (LLMs) nhằm đảm bảo sự riêng tư tuyệt đối theo chuẩn GDPR."
  },
  {
    q: "MoreNote khác gì so với Notion hay Obsidian?",
    a: "MoreNote là sự kết hợp hoàn hảo giữa giao diện thân thiện, dễ dùng của Notion và tốc độ thần tốc, khả năng làm việc offline hoàn toàn (Local-first) của Obsidian. Chúng tôi còn bổ sung thêm AI bản địa hóa chuyên sâu giúp bạn tự động hóa việc tóm tắt và lên ý tưởng."
  },
  {
    q: "Tôi có thể sử dụng miễn phí không?",
    a: "Có. Gói Miễn phí của MoreNote cung cấp đầy đủ các tính năng cơ bản, không giới hạn số lượng thiết bị đồng bộ và không giới hạn dung lượng lưu trữ cục bộ. Bạn chỉ cần nâng cấp lên gói Pro khi cần sử dụng AI nâng cao hoặc lưu trữ đám mây dung lượng lớn."
  },
  {
    q: "Ứng dụng hỗ trợ các nền tảng nào?",
    a: "Hiện tại MoreNote có sẵn trên Web, Windows, macOS, iOS và Android. Mọi thay đổi của bạn sẽ được đồng bộ hóa lập tức giữa tất cả các thiết bị này."
  }
];

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white border-b border-zinc-100">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-zinc-900 tracking-tight">Câu hỏi thường gặp</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border border-zinc-200 rounded-2xl overflow-hidden transition-all duration-300 ${openIdx === idx ? 'bg-zinc-50 shadow-sm' : 'bg-white hover:bg-zinc-50'}`}
            >
              <button 
                className="w-full text-left px-6 py-5 flex items-center justify-between font-bold text-lg text-zinc-900"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                {faq.q}
                <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-blue-500' : 'text-zinc-400'}`}></i>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${openIdx === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 text-zinc-600 font-medium leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQ;
