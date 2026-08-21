import React from 'react';

const reviews = [
  {
    name: "Minh Anh",
    role: "Content Creator",
    content: "MoreNote đã thay đổi hoàn toàn cách tôi làm việc. Tính năng AI giúp tôi tóm tắt hàng chục bài báo dài trong vài giây để phục vụ cho video Youtube của mình. Giao diện thì siêu sạch sẽ!",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  {
    name: "Hoàng Phát",
    role: "Sinh viên CNTT",
    content: "Mình từng dùng Notion nhưng thấy nó quá chậm khi load dữ liệu. Từ ngày chuyển sang MoreNote với Local-first, mọi thao tác gõ phím đều tức thì. Khả năng viết Markdown của nó rất xuất sắc.",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Lê Nga",
    role: "Project Manager",
    content: "Team của tôi gồm 15 người và chúng tôi quản lý mọi thứ từ Wiki dự án đến Task trên MoreNote. Tính năng bình luận thời gian thực và Shared Spaces hoạt động không có điểm chê.",
    avatar: "https://i.pravatar.cc/150?img=32"
  },
  {
    name: "Tiến Dũng",
    role: "Freelancer",
    content: "Tuyệt vời nhất là tôi không cần phải lo lắng về việc mất mạng. Tôi hay làm việc ở quán cafe wifi chập chờn, tính năng Offline mode thực sự là cứu cánh. Rất đáng tiền!",
    avatar: "https://i.pravatar.cc/150?img=59"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-zinc-900 tracking-tight">Hàng ngàn người dùng đã tin chọn</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-amber-400 mb-4">
                {[1,2,3,4,5].map(i => <i key={i} className="fa-solid fa-star text-sm mr-1"></i>)}
              </div>
              <p className="text-zinc-700 font-medium leading-relaxed mb-8 text-lg">"{review.content}"</p>
              <div className="flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover bg-zinc-100" />
                <div>
                  <h4 className="font-bold text-zinc-900">{review.name}</h4>
                  <p className="text-sm text-zinc-500 font-medium">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
