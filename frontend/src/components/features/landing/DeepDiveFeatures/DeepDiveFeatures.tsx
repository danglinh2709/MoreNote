import React from 'react';

const DeepDiveFeatures: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight">Chi tiết từng tính năng</h2>
          <p className="text-xl text-zinc-500 font-medium max-w-2xl mx-auto mt-4">Chúng tôi chú ý đến từng pixel nhỏ nhất để mang lại trải nghiệm hoàn hảo.</p>
        </div>

        {/* 6-box Bento Grid for detailed features */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-auto lg:auto-rows-[280px]">
          
          {/* Big Box 1 (Spans 2x2) */}
          <div className="md:col-span-2 lg:row-span-2 bg-white rounded-[2rem] p-8 border border-zinc-200 shadow-sm relative overflow-hidden group">
             <div className="relative z-10 lg:w-2/3">
               <h3 className="text-3xl font-bold text-zinc-900 mb-4">Offline Mode đích thực</h3>
               <p className="text-lg text-zinc-600 font-medium mb-6">Mất mạng? Không thành vấn đề. MoreNote lưu trữ dữ liệu trực tiếp trên thiết bị của bạn. Bạn có thể đọc, viết, chỉnh sửa mọi thứ mà không cần Internet. Khi có mạng, mọi thứ sẽ tự động đồng bộ ngầm mà không hề gây đứt đoạn trải nghiệm.</p>
               <ul className="space-y-3">
                 <li className="flex gap-2 text-zinc-700 font-medium"><i className="fa-solid fa-wifi text-emerald-500 mt-1"></i> Hoạt động 100% không cần mạng</li>
                 <li className="flex gap-2 text-zinc-700 font-medium"><i className="fa-solid fa-rotate text-blue-500 mt-1"></i> Xử lý xung đột đồng bộ thông minh</li>
               </ul>
             </div>
             <div className="absolute right-[-10%] bottom-[-10%] w-80 h-80 opacity-5 group-hover:opacity-10 transition-all hidden lg:block">
                <i className="fa-solid fa-database text-[14rem] text-zinc-900"></i>
             </div>
          </div>

          {/* Medium Box 1 */}
          <div className="md:col-span-2 bg-blue-600 rounded-[2rem] p-8 relative overflow-hidden group text-white shadow-lg flex flex-col justify-center">
            <div className="relative z-10 w-3/4">
              <h3 className="text-2xl font-bold mb-3">Tìm kiếm siêu tốc (Ctrl+K)</h3>
              <p className="text-blue-100 font-medium">Bấm Ctrl+K ở bất kỳ đâu để mở thanh tìm kiếm toàn cầu. Tìm theo tên, nội dung, hay tag chỉ trong mili-giây.</p>
            </div>
            <i className="fa-solid fa-magnifying-glass absolute right-4 bottom-4 text-8xl opacity-20 group-hover:scale-110 transition-transform"></i>
          </div>

          {/* Small Box 1 */}
          <div className="bg-white rounded-[2rem] p-8 border border-zinc-200 shadow-sm relative overflow-hidden flex flex-col justify-center">
             <i className="fa-solid fa-table-columns text-3xl text-purple-500 mb-4"></i>
             <h3 className="text-xl font-bold text-zinc-900 mb-2">Kanban Board</h3>
             <p className="text-sm text-zinc-600 font-medium">Kéo thả linh hoạt các thẻ công việc giống như Trello, nhưng mạnh mẽ hơn.</p>
          </div>

          {/* Small Box 2 */}
          <div className="bg-white rounded-[2rem] p-8 border border-zinc-200 shadow-sm relative overflow-hidden flex flex-col justify-center">
             <i className="fa-solid fa-calendar-days text-3xl text-orange-500 mb-4"></i>
             <h3 className="text-xl font-bold text-zinc-900 mb-2">Lịch tích hợp</h3>
             <p className="text-sm text-zinc-600 font-medium">Gắn ngày hết hạn cho ghi chú và hiển thị chúng trực tiếp trên Lịch làm việc.</p>
          </div>

        </div>
      </div>
    </section>
  );
};
export default DeepDiveFeatures;
