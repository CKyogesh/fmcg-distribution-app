import React, { useState } from "react";
import { Menu, Bell, Package, ChevronDown, RefreshCw } from "lucide-react";
import { useApp } from "../../context/AppContext";
import NotificationPanel from "./NotificationPanel";

const Header = () => {
  const { setSidebarOpen, getUnreadNotifications, getLowStockItems } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const unread = getUnreadNotifications();
  const lowStock = getLowStockItems();

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-30 bg-gradient-to-r from-blue-800 to-blue-700 shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left: Menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-white hover:bg-blue-600 p-2 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-white font-bold text-sm leading-none">FMCG Manager</h1>
                <p className="text-blue-200 text-xs">Distribution System</p>
              </div>
            </div>
          </div>

          {/* Center: Live indicator */}
          <div className="hidden md:flex items-center gap-2 bg-blue-600/50 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-green-400 rounded-full pulse-animation" />
            <span className="text-blue-100 text-xs font-medium">Live Updates Active</span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {lowStock.length > 0 && (
              <div className="hidden sm:flex items-center gap-1 bg-red-500/80 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
                <span className="text-white text-xs font-medium">{lowStock.length} Low Stock</span>
              </div>
            )}

            <button
              onClick={handleRefresh}
              className="text-white hover:bg-blue-600 p-2 rounded-lg transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
            </button>

            <button
              onClick={() => setShowNotifications(true)}
              className="relative text-white hover:bg-blue-600 p-2 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unread > 0 && (
                <span className="notification-badge text-xs">{unread > 9 ? "9+" : unread}</span>
              )}
            </button>

            <div className="flex items-center gap-2 bg-blue-600/50 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors">
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">AM</span>
              </div>
              <span className="hidden sm:block text-white text-sm font-medium">Admin</span>
              <ChevronDown className="w-3 h-3 text-blue-200" />
            </div>
          </div>
        </div>
      </header>

      {showNotifications && (
        <NotificationPanel onClose={() => setShowNotifications(false)} />
      )}
    </>
  );
};

export default Header;