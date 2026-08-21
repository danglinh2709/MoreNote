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
    <section className="min-h-screen flex font-sans">
      <div className="flex-1 flex flex-col items-center justify-center px-8 bg-white">
        <div className="w-full max-w-sm space-y-12">
          <Link to={ROUTES.HOME} className="inline-block">
            <img
              src="/imglist/MoreNOTE (2).png"
              alt="MoreNote Logo"
              className="h-10 w-auto"
            />
          </Link>

          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
              Welcome to MoreNote!
            </h1>
            <p className="text-gray-500 text-lg font-medium">
              Sign up and start taking notes.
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
            submitLabel="Create account"
            showPasswordField={true}
          />

          <p className="text-center text-gray-600 font-medium">
            Already have an account?{" "}
            <Link to={ROUTES.LOGIN} className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-blue-600 flex-col items-center justify-center text-white relative overflow-hidden p-20">
        <div className="relative z-10 text-center space-y-6 max-w-lg">
          <h2 className="text-6xl font-black leading-tight italic">
            Work. School. Life.
          </h2>
          <p className="text-2xl text-blue-100 font-medium tracking-wide">
            Remember everything
          </p>
        </div>

        <div className="absolute top-0 right-0 p-20 opacity-20 pointer-events-none">
          <div className="grid grid-cols-2 gap-4 translate-x-1/2 rotate-12">
            <div className="w-40 h-40 rounded-3xl bg-orange-400"></div>
            <div className="w-48 h-48 rounded-full bg-green-400"></div>
            <div className="w-56 h-56 rounded-2xl bg-pink-400 -translate-y-10"></div>
            <div className="w-40 h-40 rounded-tl-full bg-yellow-400"></div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
};

export default Registration;
