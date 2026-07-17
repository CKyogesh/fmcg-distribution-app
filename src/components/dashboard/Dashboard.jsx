import React from "react";
import { TrendingUp, BarChart3, Zap } from "lucide-react";
import QuickStats from "./QuickStats";
import ActivityFeed from "./ActivityFeed";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";

const Dashboard = () => {
  const { orders, vehicles, retailers } = useApp();

  const zonePerformance = [
    { zone: "North", orders: 28, revenue: 11200, color: "bg-blue-500" },
    { zone: "South", orders: 22, revenue: 8900, color: "bg-green-500" },
    { zone: "East", orders: 15, revenue: 6100, color: "bg-purple-500" },
    { zone: "West", orders: 12, revenue: 4800, color: "bg-orange-500" },
  ];

  const maxRevenue = Math.max(...zonePerformance.map((z) => z.revenue));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Operations Dashboard</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Real-time overview — {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
          <Zap className="w-3.5 h-3.5 text-green-600" />
          <span className="text-xs font-medium text-green-700">Live Mode</span>
        </div>
      </div>

      {/* Quick Stats */}
      <QuickStats />

      {/* Activity Feed */}
      <ActivityFeed />

      {/* Zone Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-slate-800">Revenue by Zone</h3>
          </div>
          <div className="space-y-4">
            {zonePerformance.map((zone) => (
              <div key={zone.zone}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${zone.color}`} />
                    <span className="text-sm font-medium text-slate-700">{zone.zone} Zone</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{zone.orders} orders</span>
                    <span className="text-sm font-bold text-slate-800">{formatCurrency(zone.revenue)}</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${zone.color}`}
                    style={{ width: `${(zone.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Status Summary */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-slate-800">Fleet Summary</h3>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: "Available", status: "Available", color: "bg-green-100 text-green-800", count: vehicles.filter(v => v.status === "Available").length },
              { label: "Loading", status: "Loading", color: "bg-orange-100 text-orange-800", count: vehicles.filter(v => v.status === "Loading").length },
              { label: "On Route", status: "On Route", color: "bg-blue-100 text-blue-800", count: vehicles.filter(v => v.status === "On Route").length },
            ].map(({ label, color, count }) => (
              <div key={label} className={`${color} rounded-xl p-3 text-center`}>
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-xs font-medium mt-0.5">{label}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {vehicles.map((v) => (
              <div key={v.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      v.status === "Available" ? "bg-green-500" :
                      v.status === "On Route" ? "bg-blue-500" : "bg-orange-500"
                    }`}
                  />
                  <span className="text-sm font-medium text-slate-700">{v.vehicleNumber}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">{v.driver}</span>
                  {v.fuelLevel < 50 && (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded">
                      ⛽ {v.fuelLevel}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;