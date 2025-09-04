import "./Header.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Header() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [openDown, setopenDown] = useState(false);

  return (
    <header>
      <div className="header-content">
        <p>
          <span className="write-more">More</span>
          <span className="write-note">Note</span>
        </p>
        <Link to="/why">Tại sao lại là MoreNote?</Link>
        <div
          className="dropdown"
          onMouseEnter={() => setopenDown(true)}
          onMouseLeave={() => setopenDown(false)}
        >
          <span className="dropdown-title"> Khám phá</span>
          <i className="fa-solid fa-chevron-down"></i>
          {openDown && (
            <div className="dropdown-menu">
              <div className="box">
                <h3>Giải pháp</h3>
                <ul>
                  <li>
                    <Link to="/note">Ghi chú</Link>
                  </li>
                  <li>
                    <Link to="/self-organize">Tự tổ chức</Link>
                  </li>
                  <li>
                    <Link to="/productivity">Năng suất</Link>
                  </li>
                  <li>
                    <Link to="/teams">Các đội</Link>
                  </li>
                </ul>
              </div>
              <div className="box">
                <h3>Đặc trưng</h3>
                <ul>
                  <li>
                    <Link to="/ai-features">Tính năng AI</Link>
                  </li>
                  <li>
                    <Link to="/collaboration">Sự hợp tác</Link>
                  </li>
                  <li>
                    <Link to="/web-clipper">Web Clipper</Link>
                  </li>
                  <li>
                    <Link to="/advanced-search">Tìm kiếm nâng cao</Link>
                  </li>
                  <li>
                    <Link to="/document-scan">Quét tài liệu</Link>
                  </li>
                  <li>
                    <Link to="/personalization">Cá nhân hóa</Link>
                  </li>
                  <li>
                    <Link to="/tasks">Nhiệm vụ</Link>
                  </li>
                  <li>
                    <Link to="/calendar">Lịch</Link>
                  </li>
                </ul>
              </div>
              <div className="box">
                <h3>Hệ sinh thái AI</h3>
                <ul>
                  <li>
                    <Link to="/ai-transcription">Phiên âm AI</Link>
                  </li>
                  <li>
                    <Link to="/ai-rewrite">Viết lại AI</Link>
                  </li>
                  <li>
                    <Link to="/ai-text-to-speech">
                      Chuyển văn bản thành giọng nói bằng AI
                    </Link>
                  </li>
                  <li>
                    <Link to="/ai-meeting-notes">
                      Người ghi chép cuộc họp AI
                    </Link>
                  </li>
                  <li>
                    <Link to="/ai-chart">Biểu đồ AI</Link>
                  </li>
                  <li>
                    <Link to="/ai-detector">Máy đồ AI</Link>
                  </li>
                </ul>
              </div>
              <div className="box">
                <h3>Năng suất hệ sinh thái</h3>
                <ul>
                  <li>
                    <Link to="/pdf-editor">Trình chỉnh sửa PDF</Link>
                  </li>
                  <li>
                    <Link to="/pdf-converter">Trình chuyển đổi PDF</Link>
                  </li>
                  <li>
                    <Link to="/online-notebook">Sổ tay trực tuyến</Link>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
        <Link to="/plan">Kế hoạch</Link>
        <Link to="/company">Doanh nghiệp</Link>
        <button>
          <span className="get-started-text" onClick={() => setShowModal(true)}>
            GET STARTED
          </span>
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>How do you plan to use our app?</h2>
            <p>We’ll set up the best experience for your needs.</p>
            <button onClick={() => navigate("/registration")}>
              <i className="fa-solid fa-chart-line"></i>
              For my productivity <strong>→</strong>
            </button>
            <button onClick={() => navigate("/registration")}>
              <i className="fa-solid fa-users"></i>
              To work with others <strong>→</strong>
            </button>
            <button onClick={() => navigate("/registration")}>
              <i className="fa-solid fa-briefcase"></i>
              For my enterprise <strong>→</strong>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
