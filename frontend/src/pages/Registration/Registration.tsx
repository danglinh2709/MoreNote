import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "@/components/features/auth/AuthForm";
import { authService } from "@/services/authService";
import { ROUTES } from "@/constants/routes";

const Registration: React.FC = () => {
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

  const handleCreateAccount = async () => {
    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    try {
      const data = await authService.register({ email, password });

      if (data.success) {
        alert("Đăng ký thành công!");
        navigate(ROUTES.LOGIN);
      } else {
        alert("Đăng ký thất bại: " + data.message);
      }
    } catch (error) {
      alert("Lỗi khi đăng ký, vui lòng thử lại.");
      console.error(error);
    }
  };

  return (
    <section className="min-h-screen flex font-sans bg-white">
      {/* Left Column - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 relative z-10 bg-white">
        {/* Back button */}
        <Link to={ROUTES.HOME} className="absolute top-8 left-8 text-gray-400 hover:text-gray-900 transition-colors flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
          <i className="fa-solid fa-arrow-left"></i> Home
        </Link>

        <div className="w-full max-w-sm mx-auto space-y-12">
          <Link to={ROUTES.HOME} className="inline-block">
            <img src="/imglist/MoreNOTE (2).png" alt="MoreNote Logo" className="h-10 w-auto" />
          </Link>

          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Create an account
            </h1>
            <p className="text-gray-500 font-medium">
              Start capturing your ideas instantly.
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
            onSubmit={handleCreateAccount}
            submitLabel="Sign Up"
            showPasswordField={true}
          />

          <p className="text-center text-gray-600 font-medium pt-4">
            Already have an account?{" "}
            <Link to={ROUTES.LOGIN} className="text-blue-600 hover:text-blue-700 font-bold transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>

      {/* Right Column - Visual */}
      <div className="hidden lg:flex flex-1 bg-blue-600 flex-col items-center justify-center text-white relative overflow-hidden">
        {/* Abstract 3D-like shapes */}
        <div className="absolute top-0 right-0 p-20 opacity-40 pointer-events-none z-0">
          <div className="grid grid-cols-2 gap-8 translate-x-1/3 -translate-y-1/4 rotate-12 drop-shadow-2xl">
            <div className="w-64 h-64 rounded-[3rem] bg-gradient-to-br from-white/40 to-white/0 backdrop-blur-md border border-white/20 shadow-2xl"></div>
            <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-cyan-400/80 to-blue-300/20 backdrop-blur-sm border border-white/30 translate-y-20 shadow-2xl"></div>
            <div className="w-72 h-72 rounded-[4rem] bg-gradient-to-bl from-purple-400/60 to-pink-300/10 backdrop-blur-lg border border-white/20 -translate-y-10 -translate-x-10 shadow-2xl"></div>
          </div>
        </div>

        <div className="relative z-10 text-left space-y-8 max-w-lg mr-20">
          <h2 className="text-6xl font-black leading-tight tracking-tight">
            Think clearly.<br/>
            <span className="text-blue-200">Work better.</span>
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 bg-white/20 p-2 rounded-lg"><i className="fa-solid fa-check"></i></div>
              <p className="text-xl text-blue-50">Unlimited devices & cloud sync</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 bg-white/20 p-2 rounded-lg"><i className="fa-solid fa-check"></i></div>
              <p className="text-xl text-blue-50">AI-powered note taking & formatting</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 bg-white/20 p-2 rounded-lg"><i className="fa-solid fa-check"></i></div>
              <p className="text-xl text-blue-50">Seamless real-time collaboration</p>
            </div>
          </div>
        </div>
        
        {/* Soft bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-blue-900/50 to-transparent pointer-events-none z-0"></div>
      </div>
    </section>
  );
};

export default Registration;
