import React from "react";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const TextArea: React.FC<TextAreaProps> = ({
  label,
  error,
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
      <textarea
        className={`w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-gray-300 font-medium resize-none min-h-[150px] ${
          error ? "border-red-500 bg-red-50 focus:ring-red-500/10 focus:border-red-500" : ""
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-bold text-red-500 pl-4 animate-in fade-in slide-in-from-top-1">{error}</p>}
    </div>
  );
};

export default TextArea;
