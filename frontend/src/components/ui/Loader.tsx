import React from "react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  color?: string;
}

const Loader: React.FC<LoaderProps> = ({ size = "md", color = "text-blue-600" }) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`${sizes[size]} border-4 border-gray-200 border-t-current rounded-full animate-spin ${color}`}></div>
    </div>
  );
};

export default Loader;
