import "./Benefit.css";
import { useNavigate } from "react-router-dom";

function Benefit() {
  const navigate = useNavigate();
  return (
    <>
      <div className="intro-content">
        <div className="general-assessment">
          Hơn 1000+ người đã tin tưởng sử dụng để quản lý công việc hiệu quả và
          không bỏ lỡ điều quan trọng{" "}
        </div>
        <div className="general-number">
          <span>4.7</span>
          <br />
          <i>⭐⭐⭐⭐⭐</i>
          <p>330 ratings</p>
        </div>
        <div className="general-download">
          <span>500</span>
          <p>Số lượt tải xuống trên các ứng dụng</p>
        </div>
      </div>
      <div className="intro-generalcontent">
        More Note là lựa chọn hàng đầu dành cho những ai muốn quản lý công việc
        và ghi chú một cách thông minh, nhanh chóng và tiện lợi. Với giao diện
        thân thiện, khả năng đồng bộ đa thiết bị và tính năng nhắc nhở linh
        hoạt, More Note giúp bạn dễ dàng ghi nhớ, sắp xếp và hoàn thành mọi
        nhiệm vụ trong ngày. More Note không chỉ là ứng dụng ghi chú – mà còn là
        trợ lý cá nhân giúp bạn làm chủ thời gian và nâng cao hiệu suất sống mỗi
        ngày.
      </div>

      <div className="benefit-bonus-container">
        <div className="benefit-bonus">
          <p className="benefit-bonus-title">
            Tại sao MoreNote là<span> lựa chọn hàng đầu </span>!?
          </p>
          <img src="./imglist/MoreNOTE.png" alt="" />
        </div>
        <div className="benefit-container">
          <div className="benefit">
            <div className="benefit-tipone">
              <i className="fa-solid fa-pen-to-square"></i>
              <p className="title"> Ghi, thêm, hoàn thành nhanh</p>
            </div>
            <p className="description">
              Tạo công việc mới chỉ trong vài giây. Dễ dàng chỉnh sửa, xóa hoặc
              đánh dấu hoàn thành bất kỳ lúc nào, giúp bạn quản lý danh sách
              công việc thật linh hoạt.
            </p>
          </div>
          <div className="benefit">
            <div className="benefit-tipone">
              <i className="fa-solid fa-list-check"></i>
              <p className="title">Quản lý công việc hiệu quả</p>
            </div>

            <p className="description">
              Sắp xếp công việc theo danh sách, gắn nhãn và thiết lập mức độ ưu
              tiên. Tập trung vào những việc quan trọng nhất để nâng cao năng
              suất mỗi ngày.
            </p>
          </div>
          <div className="benefit">
            <div className="benefit-tipone">
              <i className="fa-solid fa-stopwatch"></i>
              <p className="title">Theo dõi và nhắc nhở thông minh</p>
            </div>

            <p className="description">
              Thiết lập hạn hoàn thành và địa điểm nhắc nhở để không bỏ lỡ bất
              kỳ nhiệm vụ nào. Giúp bạn luôn chủ động và đúng tiến độ.
            </p>
          </div>
          <div className="benefit">
            <div className="benefit-tipone">
              <i className="fa-solid fa-users"></i>
              <p className="title">Chia sẻ và cộng tác dễ dàng</p>
            </div>

            <p className="description">
              Mời bạn bè hoặc đồng nghiệp tham gia danh sách công việc. Cùng
              nhau chia sẻ ý tưởng, phân công nhiệm vụ và theo dõi tiến độ chung
              một cách minh bạch.
            </p>
          </div>
        </div>
      </div>
      <button className="benefit-btn" onClick={() => navigate("/registration")}>
        Bắt đầu ngay
      </button>
      <hr />

      {/* <div className="benefit-bonus">
        <div className="benefit-bonus-img">
          <p className="title-bonus">Đơn giản hóa việc học của bạn</p>
          <p className="description-bonus">
            Đơn giản hóa việc học, tối ưu hóa thời gian và giữ cho mọi mục tiêu
            luôn trong tầm tay. Hãy để công việc học tập trở nên trọn vẹn và thú
            vị hơn mỗi ngày.
          </p>
          <button onClick={() => navigate("/registration")}>
            Lựa chọn tốt nhất
          </button>
        </div>
        <img src="/imglist/back-to-school-playful.webp" alt="" />
      </div>
      <div className="benefit-bonus">
        <img src="/imglist/collaboration.webp" alt="" />
        <div className="benefit-bonus-img">
          <p className="title-bonus">Đồng bộ hóa trên nhiều thiết bị</p>
          <p className="description-bonus">
            Dễ dàng truy cập và quản lý danh sách công việc của bạn từ bất kỳ
            thiết bị nào — điện thoại, máy tính bảng hay máy tính bàn — để luôn
            giữ kết nối, đồng bộ và duy trì hiệu suất cao mọi lúc, mọi nơi.
          </p>
          <button onClick={() => navigate("/registration")}>
            Lựa chọn tốt nhất
          </button>
        </div>
      </div> */}
    </>
  );
}

export default Benefit;
