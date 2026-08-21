import React, { useState } from "react";
import { User, Bell, Palette, Puzzle, ChevronRight, LogOut } from "lucide-react";
import { authService } from "@/services/authService";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

const MoreView: React.FC = () => {
  const [activeTab, setActiveTab] = useState("account");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate(ROUTES.LOGIN);
    } catch {
      navigate(ROUTES.LOGIN);
    }
  };

  const tabs = [
    { id: "account", label: "My account", icon: <User size={16} /> },
    { id: "appearance", label: "Appearance", icon: <Palette size={16} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={16} /> },
    { id: "integrations", label: "Integrations", icon: <Puzzle size={16} /> },
  ];

  return (
    <div className="flex-1 flex overflow-hidden bg-white font-sans border-t border-gray-100 min-h-0">
      <div className="w-64 bg-gray-50 border-r border-gray-100 flex flex-col pt-8">
        <h2 className="px-6 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Settings</h2>
        <nav className="flex-1 px-3 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${
                activeTab === tab.id
                  ? "bg-gray-200 text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center space-x-3">
                {tab.icon}
                <span>{tab.label}</span>
              </div>
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-200/50">
          <button 
            onClick={() => void handleLogout()}
            className="w-full flex items-center space-x-3 px-3 py-2 text-sm rounded-md text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={16} />
            <span>Log out</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-10 py-10 custom-scrollbar">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            {tabs.find((t) => t.id === activeTab)?.label}
          </h1>

          {activeTab === "account" && (
            <div className="space-y-8">
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900">Profile Information</h3>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500">
                    U
                  </div>
                  <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-md hover:bg-gray-50">
                    Change photo
                  </button>
                </div>
                <div className="space-y-3 pt-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Email</label>
                    <input type="email" disabled value="user@example.com" className="w-full max-w-sm px-3 py-2 border border-gray-200 rounded-md bg-gray-50 text-gray-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Preferred Name</label>
                    <input type="text" defaultValue="User" className="w-full max-w-sm px-3 py-2 border border-gray-200 rounded-md text-gray-900 text-sm focus:border-gray-400 focus:outline-none" />
                  </div>
                </div>
              </section>

              <div className="border-t border-gray-100"></div>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900">Danger Zone</h3>
                <button className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-md hover:bg-red-50">
                  Delete my account
                </button>
              </section>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-6">
              <p className="text-sm text-gray-500 mb-4">Customize how MoreNote looks on your device.</p>
              
              <div className="flex items-center justify-between py-3 border-b border-gray-50 cursor-pointer group">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Theme</h4>
                  <p className="text-xs text-gray-500 mt-1">Light, dark, or system preference</p>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <span>Light</span>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500" />
                </div>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-50 cursor-pointer group">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Typography</h4>
                  <p className="text-xs text-gray-500 mt-1">Adjust font family and size</p>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <span>Default (Inter)</span>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <p className="text-sm text-gray-500 mb-4">Manage how you receive alerts and updates.</p>
              
              <label className="flex items-start space-x-3 cursor-pointer group">
                <input type="checkbox" defaultChecked className="mt-1 rounded border-gray-300 text-gray-900 focus:ring-gray-900" />
                <div>
                  <span className="block text-sm font-medium text-gray-900">Email notifications</span>
                  <span className="block text-xs text-gray-500 mt-0.5">Receive a daily summary of missed activity.</span>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer group">
                <input type="checkbox" defaultChecked className="mt-1 rounded border-gray-300 text-gray-900 focus:ring-gray-900" />
                <div>
                  <span className="block text-sm font-medium text-gray-900">Desktop push notifications</span>
                  <span className="block text-xs text-gray-500 mt-0.5">Get instantly notified when someone mentions you.</span>
                </div>
              </label>
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Puzzle size={40} className="text-gray-200 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Connect your tools</h3>
              <p className="text-sm text-gray-500 max-w-sm">
                Integrations with GitHub, Slack, and Google Drive will be available soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoreView;
