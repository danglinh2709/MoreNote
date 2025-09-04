import "./Registration.css";
import { useState } from "react";
import AuthForm from "../../components/AuthForm/AuthForm";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api.js";

function Registration() {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [step, setStep] = useState(1);
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Hàm xử lý khi gõ email
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(emailRegex.test(value));
  };

  const handleContinue = () => {
    if (isValid) {
      setStep(2);
    }
  };
  const handleCreateAccount = async () => {
    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    try {
      const response = await API.post("/auth/register", {
        username: "", // hoặc bạn thêm state username
        email: email,
        password: password,
      });

      if (response.data.success) {
        alert("Đăng ký thành công!");
        navigate("/login");
      } else {
        alert("Đăng ký thất bại: " + response.data.message);
      }
    } catch (error) {
      alert("Lỗi khi đăng ký, vui lòng thử lại.");
      console.error(error);
    }
  };

  return (
    <section className="registration-container">
      <div className="registration-page">
        <div className="registration-logo">
          <img src="./imglist/MoreNOTE (2).png" alt="" />
        </div>
        <div className="registration-content">
          <h1>Welcome to MoreNote!</h1>
          <p className="sign-up">Sign up and start taking notes.</p>
          <AuthForm
            email={email}
            onEmailChange={handleEmailChange}
            isValid={isValid}
            step={step}
            onContinue={handleContinue}
            password={password}
            onPasswordChange={(e) => {
              setPassword(e.target.value);
            }}
            onSubmit={handleCreateAccount}
            submitLabel="Create account"
            showPasswordField={true}
          />

          <p className="registration-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
      <div className="registration-allimage">
        <h2>Work. School. Life.</h2>
        <p>Remember everything</p>
        <div className="color-shapes">
          <div className="shape shape-orange"></div>
          <div className="shape shape-green"></div>
          <div className="shape shape-pink"></div>
          <div className="shape shape-yellow"></div>
          <div className="shape shape-blue"></div>
        </div>
      </div>
    </section>
  );
}

export default Registration;
