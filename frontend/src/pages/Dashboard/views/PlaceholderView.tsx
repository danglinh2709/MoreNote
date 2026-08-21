import React from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

const PlaceholderView: React.FC<{ title: string; description?: string }> = ({
  title,
  description = "This area will be available in a future update.",
}) => {
  const navigate = useNavigate();
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-10 bg-[#fafafa] text-center">
      <h1 className="text-2xl font-black text-gray-900">{title}</h1>
      <p className="text-gray-500 mt-2 max-w-md">{description}</p>
      <button
        type="button"
        onClick={() => navigate(ROUTES.DASHBOARD_HOME)}
        className="mt-6 px-5 py-2.5 rounded-full bg-[#00a82d] text-white text-sm font-bold hover:bg-[#008f26]"
      >
        Back to Home
      </button>
    </div>
  );
};

export default PlaceholderView;
