import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";
import Dashboard from "./components/dashboard/Dashboard";
import Inventory from "./components/inventory/Inventory";
import Sales from "./components/sales/Sales";
import Retailers from "./components/retailers/Retailers";
import Delivery from "./components/delivery/Delivery";
import { useRealTimeUpdates } from "./hooks/useRealTimeUpdates";
import "./styles/index.css";

const AppContent = () => {
  const { activeTab } = useApp();
  useRealTimeUpdates();

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <Dashboard />;
      case "inventory": return <Inventory />;
      case "sales": return <Sales />;
      case "retailers": return <Retailers />;
      case "delivery": return <Delivery />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <Sidebar />

      {/* Main Content */}
      <main className="lg:ml-64 pt-14">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const App = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;