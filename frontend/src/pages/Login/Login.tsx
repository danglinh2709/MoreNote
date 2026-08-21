import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "@/components/features/auth/AuthForm";
import { authService } from "@/services/authService";
import { ROUTES } from "@/constants/routes";
import { motion } from "framer-motion";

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
    <section className="min-h-screen flex font-sans bg-white overflow-hidden">
      {/* Left Column - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 relative z-10 bg-white">
        <Link to={ROUTES.HOME} className="absolute top-8 left-8 text-gray-400 hover:text-gray-900 transition-colors flex items-center gap-2 font-bold text-sm uppercase tracking-wider group">
          <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> Home
        </Link>

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-sm mx-auto space-y-12"
        >
          <Link to={ROUTES.HOME} className="inline-block">
            <img src="/imglist/MoreNOTE (2).png" alt="MoreNote Logo" className="h-14 w-auto object-contain" />
          </Link>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl font-extrabold text-gray-900 tracking-tight"
            >
              Welcome back
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-gray-500 font-medium"
            >
              Enter your details to sign in to your account.
            </motion.p>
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

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center text-gray-600 font-medium pt-4"
          >
            Don't have an account?{" "}
            <Link to={ROUTES.REGISTRATION} className="text-blue-600 hover:text-blue-700 font-bold transition-colors">
              Sign up
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Column - Visual */}
      <div className="hidden lg:flex flex-1 bg-[#09090b] flex-col items-center justify-center text-white relative overflow-hidden">
        {/* Dynamic Glowing Background */}
        <div className="absolute inset-0 bg-[#09090b]"></div>
        
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"
        ></motion.div>
        
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"
        ></motion.div>

        <div className="relative z-10 text-center space-y-8 max-w-xl px-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="w-20 h-20 bg-white/5 backdrop-blur-xl rounded-3xl mx-auto flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.05)]"
          >
            <i className="fa-solid fa-bolt-lightning text-4xl text-blue-400"></i>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl font-bold leading-tight"
          >
            Pick up where you left off.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl text-gray-400 font-medium leading-relaxed"
          >
            Access your notes, tasks, and team collaborations from anywhere, at any time.
          </motion.p>
        </div>

        {/* Grid Floor */}
        <div className="absolute bottom-0 inset-x-0 h-1/2 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:linear-gradient(to_top,#000,transparent)] pointer-events-none" style={{ transform: 'perspective(1000px) rotateX(60deg)' }}></div>
      </div>
    </section>
  );
};

export default Login;
