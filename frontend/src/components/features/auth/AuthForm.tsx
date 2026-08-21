import React from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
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
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      className="flex flex-col space-y-6 w-full max-w-sm font-sans mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={onEmailChange}
          disabled={disableEmail !== undefined ? disableEmail : step === 2}
          className="w-full h-12 text-lg bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:border-blue-500 transition-all rounded-xl"
        />
        
        <AnimatePresence mode="popLayout">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Button
                className="w-full h-12 text-lg font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
                disabled={!isValid}
                onClick={onContinue}
              >
                Continue with Email
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {step === 2 && showPasswordField && (
          <motion.div 
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="space-y-4 overflow-hidden"
          >
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={onPasswordChange}
              autoFocus
              className="w-full h-12 text-lg bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:border-blue-500 transition-all rounded-xl"
            />
            <Button
              className="w-full h-12 text-lg font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
              disabled={password.length < 6}
              onClick={onSubmit}
            >
              {submitLabel}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={itemVariants} className="relative py-4 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-100"></div>
        </div>
        <span className="relative px-4 bg-white text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none">or continue with</span>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="w-full h-12 flex items-center justify-center border-gray-200/80 text-gray-700 hover:bg-gray-50 hover:border-gray-300 rounded-xl transition-all hover:-translate-y-0.5"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/pwa/google.svg" className="w-5 h-5 mr-2" alt="Google" />
          Google
        </Button>
        <Button 
          variant="outline" 
          className="w-full h-12 flex items-center justify-center border-gray-200/80 text-gray-700 hover:bg-gray-50 hover:border-gray-300 rounded-xl transition-all hover:-translate-y-0.5"
        >
          <i className="fa-brands fa-apple text-xl mr-2"></i>
          Apple
        </Button>
      </motion.div>

      <motion.p variants={itemVariants} className="text-[10px] text-gray-400 text-center leading-relaxed pt-6 font-bold uppercase tracking-wider">
        By continuing, you agree to our{" "}
        <a href="#" className="text-gray-900 hover:underline">Terms</a> and <a href="#" className="text-gray-900 hover:underline">Privacy</a>.
      </motion.p>
    </motion.div>
  );
};

export default AuthForm;
