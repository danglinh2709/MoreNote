import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "@/components/features/auth/AuthForm";
import { authService } from "@/services/authService";
import { ROUTES } from "@/constants/routes";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [step, setStep] = useState(1);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(emailRegex.test(value));
  };

  const handleContinue = () => {
    if (isValid) setStep(2);
  };

  const handleLogin = async () => {
    if (!isValid || password.length < 6) {
      alert("Email hoặc mật khẩu không hợp lệ");
      return;
    }

    try {
      const data = await authService.login({ email, password });

      if (data.success) {
        alert("Đăng nhập thành công!");
        navigate(ROUTES.DASHBOARD_HOME);
      } else {
        alert(`Đăng nhập thất bại: ${data.message}`);
      }
    } catch (error: any) {
      alert("Có lỗi xảy ra, vui lòng thử lại.");
      console.error("Login error:", error);
    }
  };

  return (
    <section className="min-h-screen flex font-sans bg-white">
      {/* Left Column - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 relative">
        <Link to={ROUTES.HOME} className="absolute top-8 left-8 text-gray-400 hover:text-gray-900 transition-colors flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
          <i className="fa-solid fa-arrow-left"></i> Home
        </Link>

        <div className="w-full max-w-sm mx-auto space-y-12">
          <Link to={ROUTES.HOME} className="inline-block">
            <img src="/imglist/MoreNOTE (2).png" alt="MoreNote Logo" className="h-10 w-auto" />
          </Link>

          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Welcome back
            </h1>
            <p className="text-gray-500 font-medium">
              Enter your details to sign in to your account.
            </p>
          </div>

          <AuthForm
            email={email}
            onEmailChange={handleEmailChange}
            isValid={isValid}
            step={step}
            onContinue={handleContinue}
            password={password}
            onPasswordChange={(e) => setPassword(e.target.value)}
            onSubmit={handleLogin}
            submitLabel="Sign In"
            showPasswordField={true}
          />

          <p className="text-center text-gray-600 font-medium pt-4">
            Don't have an account?{" "}
            <Link to={ROUTES.REGISTRATION} className="text-blue-600 hover:text-blue-700 font-bold transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right Column - Visual */}
      <div className="hidden lg:flex flex-1 bg-gray-900 flex-col items-center justify-center text-white relative overflow-hidden">
        {/* Dynamic Mesh/Glow Background */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>

        <div className="relative z-10 text-center space-y-8 max-w-xl px-12">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl mx-auto flex items-center justify-center border border-white/20 shadow-2xl">
            <i className="fa-solid fa-bolt text-4xl text-blue-400"></i>
          </div>
          <h2 className="text-5xl font-bold leading-tight">
            Pick up where you left off.
          </h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed">
            Access your notes, tasks, and team collaborations from anywhere, at any time.
          </p>
        </div>

        {/* Abstract floating UI elements */}
        <div className="absolute bottom-0 right-10 translate-y-1/2 w-80 h-80 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 flex items-center justify-center">
           <div className="w-60 h-60 border border-white/5 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Login;
