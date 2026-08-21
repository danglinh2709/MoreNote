import React from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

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
  return (
    <div className="flex flex-col space-y-6 w-full max-w-sm font-sans mx-auto">
      <div className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={onEmailChange}
          disabled={disableEmail !== undefined ? disableEmail : step === 2}
        />
        
        {step === 1 && (
          <Button
            className="w-full"
            disabled={!isValid}
            onClick={onContinue}
          >
            Continue with Email
          </Button>
        )}
      </div>

      {step === 2 && showPasswordField && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500 ease-out fill-mode-both">
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={onPasswordChange}
            autoFocus
          />
          <Button
            className="w-full"
            disabled={password.length < 6}
            onClick={onSubmit}
          >
            {submitLabel}
          </Button>
        </div>
      )}

      <div className="relative py-4 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-100"></div>
        </div>
        <span className="relative px-4 bg-white text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none">or continue with</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="w-full"
          leftIcon={<img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/pwa/google.svg" className="w-5 h-5 mr-1" alt="Google" />}
        >
          Google
        </Button>
        <Button 
          variant="outline" 
          className="w-full"
          leftIcon={<i className="fa-brands fa-apple text-xl mr-1"></i>}
        >
          Apple
        </Button>
      </div>

      <p className="text-[10px] text-gray-400 text-center leading-relaxed pt-6 font-bold uppercase tracking-wider">
        By continuing, you agree to our{" "}
        <a href="#" className="text-gray-900 hover:underline">Terms</a> and <a href="#" className="text-gray-900 hover:underline">Privacy</a>.
      </p>
    </div>
  );
};

export default AuthForm;
