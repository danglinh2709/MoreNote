import React, { useState } from "react";
import "./Login.css";
import AuthForm from "../../components/AuthForm/AuthForm.jsx";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api.js"; // axios instance

function Login() {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Validate email
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(emailRegex.test(value));
  };

  const handleLogin = async () => {
    if (!isValid || password.length < 6) {
      alert("Email hoặc mật khẩu không hợp lệ");
      return;
    }

    try {
      // Gửi request login
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      // Backend trả về token + user
      const { token, user } = response.data;

      if (!token) {
        alert("Login thất bại, không nhận được token.");
        return;
      }

      // Lưu token + user vào localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Đăng nhập thành công!");
      navigate("/Dashboard"); // điều hướng tới dashboard
    } catch (error) {
      // Hiển thị lỗi chi tiết
      if (error.response) {
        // Lỗi từ backend
        alert(`Đăng nhập thất bại: ${error.response.data.message}`);
      } else {
        // Lỗi khác
        alert("Có lỗi xảy ra, vui lòng thử lại.");
      }
      console.error("Login error:", error);
    }
  };

  return (
    <section className="login-container">
      <div className="login-logo">
        <img src="./imglist/MoreNOTE (2).png" alt="Logo" />
      </div>

      <div className="login-content">
        <h1>Sign in</h1>
        <p className="sign-in">to continue to your MoreNote account.</p>

        <AuthForm
          email={email}
          onEmailChange={handleEmailChange}
          isValid={isValid}
          step={2}
          password={password}
          onPasswordChange={(e) => setPassword(e.target.value)}
          onSubmit={handleLogin}
          submitLabel="Login"
          showPasswordField={true}
        />
      </div>

      <p className="login-text">
        Don't have an account? <Link to="/registration">Create one</Link>
      </p>
    </section>
  );
}

export default Login;
