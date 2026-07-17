import React from "react";
import {
  LayoutDashboard, Package, ShoppingCart, Users, Truck, X, ChevronRight,
} from "lucide-react";
import { useApp } from "../../context/AppContext";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, description: "Overview & KPIs" },
  { id: "inventory", label: "Inventory", icon: Package, description: "Stock Management" },
  { id: "sales", label: "Sales & Orders", icon: ShoppingCart, description: "Order Tracking" },
  { id: "retailers", label: "Retailers", icon: Users, description: "Partner Management" },
  { id: "delivery", label: "Delivery & GPS", icon: Truck, description: "Vehicle Tracking" },
];

const Sidebar = () => {
  const { activeTab, setActiveTab, sidebarOpen, setSidebarOpen, getLowStockItems, orders } = useApp();

  const handleNavClick = (id) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  const getBadge = (id) => {
    if (id === "inventory") {
      const low = getLowStockItems().length;
      return low > 0 ? { count: low, color: "bg-red-500" } : null;
    }
    if (id === "sales") {
      const pending = orders.filter((o) => o.status === "Pending").length;
      return pending > 0 ? { count: pending, color: "bg-yellow-500" } : null;
    }
    return null;
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-40 transform transition-transform duration-300 flex flex-col
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-700 p-4 pt-16 lg:pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-base">Distribution Hub</p>
              <p className="text-blue-200 text-xs mt-0.5">v2.0 — Enterprise Edition</p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white hover:bg-blue-600 p-1.5 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 mt-1">
            Main Menu
          </p>
          <div className="space-y-1">
            {navItems.map(({ id, label, icon: Icon, description }) => {
              const badge = getBadge(id);
              const isActive = activeTab === id;

              return (
                <button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group
                    ${isActive
                      ? "bg-blue-700 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                >
                  <div
                    className={`p-1.5 rounded-lg flex-shrink-0 ${
                      isActive ? "bg-blue-600" : "bg-slate-100 group-hover:bg-slate-200"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-500"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${isActive ? "text-white" : ""}`}>
                      {label}
                    </p>
                    <p className={`text-xs truncate ${isActive ? "text-blue-200" : "text-slate-400"}`}>
                      {description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {badge && (
                      <span className={`${badge.color} text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold`}>
                        {badge.count}
                      </span>
                    )}
                    <ChevronRight
                      className={`w-3 h-3 transition-opacity ${
                        isActive ? "text-blue-200 opacity-100" : "text-slate-300 opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-3">
            <p className="text-xs text-slate-500 font-medium">System Status</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="w-2 h-2 bg-green-500 rounded-full pulse-animation" />
              <span className="text-xs text-slate-600">All systems operational</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 bg-blue-500 rounded-full pulse-animation" />
              <span className="text-xs text-slate-600">Live sync active</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;