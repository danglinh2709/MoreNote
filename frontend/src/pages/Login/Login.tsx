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
        <Link to={ROUTES.HOME} className="absolute top-8 left-8 text-zinc-400 hover:text-zinc-900 transition-colors flex items-center gap-2 font-semibold text-xs tracking-wider uppercase group">
          <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> Home
        </Link>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-[360px] mx-auto space-y-8"
        >
          <Link to={ROUTES.HOME} className="inline-block">
            <div className="p-2.5 border border-zinc-200 rounded-2xl inline-block shadow-sm">
              <img src="/imglist/MoreNOTE (2).png" alt="MoreNote Logo" className="h-9 w-auto object-contain mix-blend-multiply" />
            </div>
          </Link>

          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-3xl font-bold text-zinc-900 tracking-tight"
            >
              Welcome back
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-zinc-500 text-[15px]"
            >
              Enter your credentials to access your account.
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
            transition={{ delay: 0.8 }}
            className="text-center text-zinc-500 text-sm pt-4"
          >
            Don't have an account?{" "}
            <Link to={ROUTES.REGISTRATION} className="text-zinc-900 font-semibold hover:underline decoration-zinc-300 underline-offset-4 transition-all">
              Sign up
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Column - Visual */}
      <div className="hidden lg:flex flex-1 bg-[#09090b] flex-col items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[#09090b]"></div>
        
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/30 rounded-full blur-[140px] pointer-events-none"
        ></motion.div>
        
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[45rem] h-[45rem] bg-indigo-600/30 rounded-full blur-[160px] pointer-events-none"
        ></motion.div>

        <div className="relative z-10 text-center space-y-10 max-w-2xl px-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="w-24 h-24 bg-white/5 backdrop-blur-2xl rounded-3xl mx-auto flex items-center justify-center border border-white/20 shadow-[0_0_80px_rgba(255,255,255,0.1)]"
          >
            <i className="fa-solid fa-bolt-lightning text-5xl text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]"></i>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl font-bold leading-tight drop-shadow-xl"
          >
            Pick up where you left off.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-2xl text-zinc-300 font-medium leading-relaxed drop-shadow-md"
          >
            Access your notes, tasks, and team collaborations from anywhere, at any time.
          </motion.p>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-1/2 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:linear-gradient(to_top,#000,transparent)] pointer-events-none" style={{ transform: 'perspective(1200px) rotateX(60deg)' }}></div>
      </div>
    </section>
  );
};

export default Login;
