import "./Privacy.css";

function Privacy() {
  return (
    <section className="privacy">
      <h2>Bảo mật và quyền riêng tư</h2>
      <p>
        Mỗi tính năng được thiết kế để bảo vệ quyền riêng tư, vì vậy bạn có thể
        yên tâm rằng dữ liệu của bạn luôn an toàn. Để tìm hiểu thêm, hãy đọc
        Chính sách quyền riêng tư và Điều khoản bổ sung đầy đủ của chúng tôi.
      </p>
      <div className="privacy-bonus">
        <div className="bonus">
          <i className="fa-solid fa-user-lock"></i>
          <p className="privacy-title">Dữ liệu được mã hóa an toàn</p>
          <p>
            Tất cả ghi chú và thông tin cá nhân của bạn được mã hóa bằng các
            công nghệ hiện đại, đảm bảo không ai có thể truy cập trái phép.
          </p>
        </div>

        <div className="bonus">
          <i className="fa-solid fa-arrows-rotate"></i>
          <p className="privacy-title">Đồng bộ hóa an toàn trên đám mây</p>
          <p>
            Khi đồng bộ qua nhiều thiết bị, dữ liệu được truyền tải qua kết nối
            bảo mật (HTTPS), giúp bạn an tâm sử dụng mọi lúc, mọi nơi.
          </p>
        </div>

        <div className="bonus">
          <i className="fa-solid fa-shield-halved"></i>
          <p className="privacy-title">Cam kết không chia sẻ dữ liệu cá nhân</p>
          <p>
            More Note cam kết tuyệt đối không thu thập, chia sẻ hoặc bán dữ liệu
            người dùng cho bên thứ ba dưới bất kỳ hình thức nào.
          </p>
        </div>

        <div className="bonus">
          <i className="fa-solid fa-handshake-simple-slash"></i>
          <p className="privacy-title">Hỗ trợ người dùng về vấn đề bảo mật</p>
          <p>
            Nếu có thắc mắc hoặc lo ngại về bảo mật, người dùng có thể liên hệ
            đội ngũ hỗ trợ để được giải đáp và hỗ trợ nhanh chóng.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Privacy;
