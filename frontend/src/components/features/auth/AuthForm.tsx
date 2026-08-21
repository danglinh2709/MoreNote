import React from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface AuthFormProps {
  email: string;
  onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isValid: boolean;
  step: number;
  onContinue?: () => void;
  password?: string;
  onPasswordChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showPasswordField?: boolean;
  disableEmail?: boolean;
  onSubmit: () => void;
  submitLabel: string;
}

const AuthForm: React.FC<AuthFormProps> = ({
  email,
  onEmailChange,
  isValid,
  step,
  onContinue,
  password = "",
  onPasswordChange,
  showPasswordField,
  disableEmail,
  onSubmit,
  submitLabel,
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 400, damping: 30 } }
  };

  return (
    <motion.div 
      className="flex flex-col space-y-6 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="space-y-5">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700">Email address</label>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={onEmailChange}
            disabled={disableEmail !== undefined ? disableEmail : step === 2}
            className="w-full h-11 px-4 bg-white border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all rounded-lg sm:text-sm shadow-sm"
          />
        </div>
        
        <AnimatePresence mode="popLayout">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 20 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                disabled={!isValid}
                onClick={onContinue}
                className="w-full h-11 flex items-center justify-center font-medium bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all rounded-lg text-sm shadow-sm"
              >
                Continue with Email
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {step === 2 && showPasswordField && (
          <motion.div 
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="space-y-5 overflow-hidden pt-1"
          >
            <div className="space-y-2">
              <label className="block text-sm font-medium text-zinc-700">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={onPasswordChange}
                autoFocus
                className="w-full h-11 px-4 bg-white border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all rounded-lg sm:text-sm shadow-sm"
              />
            </div>
            <button
              disabled={password.length < 6}
              onClick={onSubmit}
              className="w-full h-11 flex items-center justify-center font-medium bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all rounded-lg text-sm shadow-sm"
            >
              {submitLabel}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={itemVariants} className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-zinc-500 font-medium">Or continue with</span>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <button 
          className="w-full h-11 flex items-center justify-center bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 transition-all rounded-lg text-sm font-medium shadow-sm"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/pwa/google.svg" className="w-4 h-4 mr-2.5" alt="Google" />
          Google
        </button>
        <button 
          className="w-full h-11 flex items-center justify-center bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 transition-all rounded-lg text-sm font-medium shadow-sm"
        >
          <i className="fa-brands fa-apple text-lg mr-2.5"></i>
          Apple
        </button>
      </motion.div>
    </motion.div>
  );
};

export default AuthForm;
