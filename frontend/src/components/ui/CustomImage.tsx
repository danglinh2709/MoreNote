import React, { useState } from "react";

interface CustomImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
  aspectRatio?: "square" | "video" | "auto";
}

const CustomImage: React.FC<CustomImageProps> = ({
  src,
  alt,
  className = "",
  containerClassName = "",
  aspectRatio = "auto",
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const aspectStyles = {
    square: "aspect-square",
    video: "aspect-video",
    auto: "",
  };

  return (
    <div className={`relative overflow-hidden ${aspectStyles[aspectRatio]} ${containerClassName}`}>
      {isLoading && !hasError && (
        <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
          <i className="fa-solid fa-image text-gray-200 text-3xl"></i>
        </div>
      )}
      
      {hasError ? (
        <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center text-gray-300 space-y-2">
          <i className="fa-solid fa-circle-exclamation text-3xl"></i>
          <span className="text-[10px] font-black uppercase tracking-widest">Load Failed</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isLoading ? "opacity-0" : "opacity-100"
          } ${className}`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          {...props}
        />
      )}
    </div>
  );
};

export default CustomImage;
