import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "@/components/features/auth/AuthForm";
import { authService } from "@/services/authService";
import { ROUTES } from "@/constants/routes";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    <section className="min-h-screen flex flex-col items-center justify-center px-4 bg-gray-50 font-sans">
      <div className="w-full max-w-sm space-y-10 bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
        <div className="flex flex-col items-center space-y-8">
          <Link to={ROUTES.HOME}>
            <img
              src="/imglist/MoreNOTE (2).png"
              alt="Logo"
              className="h-16 w-auto"
            />
          </Link>

          <div className="text-center space-y-2">
            <h1 className="text-3xl font-extrabold text-gray-900">Sign in</h1>
            <p className="text-gray-500 font-medium">
              to continue to your MoreNote account.
            </p>
          </div>
        </div>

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
          disableEmail={false}
        />

        <div className="text-center">
          <p className="text-gray-600 font-medium">
            Don't have an account?{" "}
            <Link
              to={ROUTES.REGISTRATION}
              className="text-blue-600 font-bold hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-12 flex items-center space-x-6 text-sm text-gray-400 font-medium">
        <Link to={ROUTES.HOME} className="hover:text-blue-600">
          Help
        </Link>
        <Link to={ROUTES.HOME} className="hover:text-blue-600">
          Privacy
        </Link>
        <Link to={ROUTES.HOME} className="hover:text-blue-600">
          Terms
        </Link>
      </div>
    </section>
  );
};

export default Login;
