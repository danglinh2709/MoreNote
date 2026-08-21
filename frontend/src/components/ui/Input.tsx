import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  className = "",
  ...props
}) => {
  return (
    <div className="w-full space-y-2 font-sans">
      {label && (
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-4">
          {label}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
            {leftIcon}
          </div>
        )}
        <input
          className={`w-full ${leftIcon ? "pl-11" : "px-6"} py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-gray-300 font-medium ${
            error ? "border-red-500 bg-red-50 focus:ring-red-500/10 focus:border-red-500" : ""
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs font-bold text-red-500 pl-4 animate-in fade-in slide-in-from-top-1">{error}</p>}
    </div>
  );
};

export default Input;
