import "./Footer.css";
function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-logo">
            <h1>Morenote</h1>
            <p>Ghi chú thông minh, kết nối mọi ý tưởng.</p>
          </div>
          <div className="footer-links">
            <a href="/about">Giới thiệu</a>
            <a href="/contact">Liên hệ</a>
            <a href="/privacy">Chính sách bảo mật</a>
            <a href="/terms">Điều khoản</a>
          </div>
          <div className="footer-social">
            <a href="#">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Morenote Corporation. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
