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
              Create an account
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-zinc-500 text-[15px]"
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
            transition={{ delay: 0.8 }}
            className="text-center text-zinc-500 text-sm pt-4"
          >
            Already have an account?{" "}
            <Link to={ROUTES.LOGIN} className="text-zinc-900 font-semibold hover:underline decoration-zinc-300 underline-offset-4 transition-all">
              Log in
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Column - Visual */}
      <div className="hidden lg:flex flex-1 bg-[#09090b] flex-col items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_70%,transparent_100%)] opacity-40"></div>

        <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0">
          <motion.div 
            animate={{ y: [0, -25, 0], rotate: [12, 18, 12] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-24 right-24 w-72 h-72 rounded-[4rem] bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl border border-white/10 shadow-2xl"
          ></motion.div>
          <motion.div 
            animate={{ y: [0, 35, 0], x: [0, -15, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 right-1/4 w-56 h-56 rounded-full bg-gradient-to-tr from-blue-500/40 to-indigo-500/20 backdrop-blur-3xl border border-white/10 shadow-[0_0_120px_rgba(59,130,246,0.4)]"
          ></motion.div>
          <motion.div 
            animate={{ y: [0, -45, 0], rotate: [-10, -5, -10] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-24 right-48 w-96 h-96 rounded-[5rem] bg-gradient-to-bl from-purple-500/30 to-pink-500/10 backdrop-blur-2xl border border-white/10 shadow-[0_0_100px_rgba(168,85,247,0.3)]"
          ></motion.div>
        </div>

        <div className="relative z-10 text-left space-y-10 max-w-2xl mr-12 px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-7xl font-bold leading-tight tracking-tight drop-shadow-xl"
          >
            Think clearly.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-lg">Work better.</span>
          </motion.h2>

          <motion.div 
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.8 } }
            }}
            className="space-y-8"
          >
            {[
              "Unlimited devices & cloud sync",
              "AI-powered note taking & formatting",
              "Seamless real-time collaboration"
            ].map((text, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  show: { opacity: 1, x: 0 }
                }}
                className="flex items-center gap-5 group"
              >
                <div className="flex-shrink-0 bg-white/10 p-3 rounded-xl border border-white/10 group-hover:bg-blue-500/40 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <i className="fa-solid fa-check text-2xl text-blue-400 group-hover:text-white transition-colors"></i>
                </div>
                <p className="text-2xl text-zinc-300 font-medium group-hover:text-white transition-colors drop-shadow-md">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#09090b] to-transparent pointer-events-none z-0"></div>
      </div>
    </section>
  );
};

export default Registration;
