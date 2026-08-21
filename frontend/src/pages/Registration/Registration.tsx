import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "@/components/features/auth/AuthForm";
import { authService } from "@/services/authService";
import { ROUTES } from "@/constants/routes";
import { motion } from "framer-motion";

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
      const username = email.split('@')[0];
      const data = await authService.register({ username, email, password });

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
              Create an account
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-gray-500 font-medium"
            >
              Start capturing your ideas instantly.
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
            onSubmit={handleCreateAccount}
            submitLabel="Sign Up"
            showPasswordField={true}
          />

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center text-gray-600 font-medium pt-4"
          >
            Already have an account?{" "}
            <Link to={ROUTES.LOGIN} className="text-blue-600 hover:text-blue-700 font-bold transition-colors">
              Log in
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Column - Visual */}
      <div className="hidden lg:flex flex-1 bg-[#09090b] flex-col items-center justify-center text-white relative overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

        {/* Floating Abstract Shapes */}
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0">
          <motion.div 
            animate={{ 
              y: [0, -20, 0], 
              rotate: [12, 15, 12] 
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-20 w-64 h-64 rounded-[3rem] bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md border border-white/10 shadow-2xl"
          ></motion.div>
          <motion.div 
            animate={{ 
              y: [0, 30, 0],
              x: [0, -10, 0] 
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-gradient-to-tr from-blue-500/30 to-purple-500/10 backdrop-blur-3xl border border-white/5 shadow-[0_0_100px_rgba(59,130,246,0.3)]"
          ></motion.div>
          <motion.div 
            animate={{ 
              y: [0, -40, 0], 
              rotate: [-10, -5, -10] 
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-20 right-40 w-80 h-80 rounded-[4rem] bg-gradient-to-bl from-indigo-500/20 to-pink-500/5 backdrop-blur-xl border border-white/10 shadow-2xl"
          ></motion.div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-left space-y-8 max-w-lg mr-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl font-black leading-tight tracking-tight"
          >
            Think clearly.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Work better.</span>
          </motion.h2>

          <motion.div 
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.8 } }
            }}
            className="space-y-6"
          >
            {[
              "Unlimited devices & cloud sync",
              "AI-powered note taking & formatting",
              "Seamless real-time collaboration"
            ].map((text, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0 }
                }}
                className="flex items-start gap-4 group"
              >
                <div className="mt-1 bg-white/10 p-2 rounded-lg border border-white/5 group-hover:bg-blue-500/30 transition-colors">
                  <i className="fa-solid fa-check text-blue-400"></i>
                </div>
                <p className="text-xl text-gray-300 font-medium group-hover:text-white transition-colors">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Soft bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#09090b] to-transparent pointer-events-none z-0"></div>
      </div>
    </section>
  );
};

export default Registration;
