import "./IntroADD.css";

function IntroADD() {
  return (
    <>
      <section className="IntroAdd-container">
        <h2>Thuần hóa công việc, sắp xếp cuộc sống của bạn</h2>
        <p>
          Ứng dụng ghi chú thông minh giúp bạn ghi nhớ mọi việc, quản lý thời
          gian hiệu quả và giữ cho cuộc sống luôn gọn gàng, ngăn nắp. Dù là công
          việc, học tập hay ý tưởng cá nhân, tất cả đều được kiểm soát dễ dàng
          trong tầm tay bạn.
        </p>
        <div className="subscribe-box">
          <input type="email" placeholder="Enter Email Here" />
          <button type="submit">Subscribe</button>
        </div>
      </section>
    </>
  );
}

export default IntroADD;
