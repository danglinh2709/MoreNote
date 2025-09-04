import { useNavigate } from "react-router-dom";
import "./Introduction.css";

function Introduction() {
  const navigate = useNavigate();
  return (
    <section className="introduction">
      <div className="introduce-left">
        <p className="introduce-left-title">
          Tổ chức công việc, hoàn thành mục tiêu, <span>MỖI NGÀY</span>
        </p>
        <p className="introduce-left-content">
          Biến mọi ý tưởng và việc cần làm thành hành động. Ứng dụng MoreNote
          giúp bạn quản lý công việc, theo dõi tiến độ và duy trì thói quen —
          tất cả trong một giao diện trực quan, dễ sử dụng.
        </p>
        <button onClick={() => navigate("/registration")}>Bắt đầu ngay</button>
      </div>
      <div className="introduce-right">
        <img src="/imglist/classnotes-template.webp" alt="" />
      </div>
    </section>
  );
}

export default Introduction;
