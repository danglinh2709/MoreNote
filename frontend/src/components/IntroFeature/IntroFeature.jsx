import { useNavigate } from "react-router-dom";
import "./IntroFeature.css";

function Introfeature() {
  const navigate = useNavigate();
  return (
    <>
      <section className="introfeature-reviews">
        <h2>
          Thông tin của bạn. <br />
          Phong cách của bạn. <br />
          Cá tính theo cách riêng
        </h2>
        <div className="comments">
          <p className="content">
            Sử dụng Morenote để ghi lại nhiều hơn là chỉ những từ ngữ. Khai thác
            sức mạnh của Internet với Web Clipper . Quét và lưu trữ các tệp, tài
            liệu và hình ảnh quan trọng. Nhắc nhở bản thân về sự tuyệt vời của
            bạn bằng ghi chú âm thanh. Dù đó là ghi chú cuộc họp, biên lai, sách
            hướng dẫn hay công thức nấu ăn gia đình, Morenote đều bảo mật chúng
            một cách an toàn.
          </p>
          <img src="./imglist/sketches.webp" alt="" />
        </div>
        <button
          className="introfeature-btn"
          onClick={() => navigate("/registration")}
        >
          Bắt đầu ngay
        </button>
      </section>
    </>
  );
}

export default Introfeature;
