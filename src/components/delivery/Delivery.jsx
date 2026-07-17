import React, { useState } from "react";
import { Truck, Navigation, MapPin, Zap, Map } from "lucide-react";
import { useApp } from "../../context/AppContext";
import VehicleCard from "./VehicleCard";
import Badge from "../common/Badge";

const Delivery = () => {
  const { vehicles, orders } = useApp();
  const [filter, setFilter] = useState("All");

  const activeDeliveries = orders.filter((o) => o.status === "In Transit");
  const pendingOrders = orders.filter((o) => o.status === "Pending");

  const filtered = filter === "All" ? vehicles : vehicles.filter((v) => v.status === filter);

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Delivery & GPS Tracking</h2>
        <p className="text-slate-500 text-sm">{vehicles.length} vehicles in fleet</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Fleet", value: vehicles.length, color: "blue" },
          { label: "Available", value: vehicles.filter(v => v.status === "Available").length, color: "green" },
          { label: "On Route", value: vehicles.filter(v => v.status === "On Route").length, color: "blue" },
          { label: "Loading", value: vehicles.filter(v => v.status === "Loading").length, color: "orange" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm text-center">
            <p className={`text-2xl font-bold text-${color}-700`}>{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* GPS Map Placeholder */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Map className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-slate-800">Live GPS Tracking</h3>
          </div>
          <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 px-2.5 py-1 rounded-lg">
            <span className="w-2 h-2 bg-green-500 rounded-full pulse-animation" />
            <span className="text-xs font-medium text-green-700">GPS Active</span>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="gps-map-placeholder h-56 flex items-center justify-center relative">
          <div className="gps-grid-lines" />
          <div className="relative z-10 text-center">
            <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg">
              <Navigation className="w-10 h-10 text-blue-600 mx-auto mb-2" />
              <p className="font-bold text-blue-900 text-sm">Google Maps / MapBox</p>
              <p className="text-blue-600 text-xs mt-1">Integration Ready</p>
              <p className="text-blue-500 text-xs mt-0.5">
                {vehicles.filter(v => v.status === "On Route").length} vehicles active
              </p>
            </div>

            {/* Vehicle pins */}
            {vehicles.filter(v => v.status === "On Route").map((v, i) => (
              <div
                key={v.id}
                className="absolute"
                style={{
                  left: `${30 + i * 25}%`,
                  top: `${20 + i * 15}%`,
                  transform: "translate(-50%, -50%)"
                }}
              >
                <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  {v.vehicleNumber}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center mt-2">
          Connect Google Maps API or MapBox for real-time vehicle tracking
        </p>
      </div>

      {/* Vehicle Filters */}
      <div className="flex flex-wrap gap-2">
        {["All", "Available", "Loading", "On Route"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === s ? "bg-blue-700 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {s}
            {s !== "All" && (
              <span className="ml-1.5 opacity-70">
                {vehicles.filter(v => v.status === s).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {filtered.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>

      {/* Active Deliveries */}
      {activeDeliveries.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-slate-800">Active Deliveries</h3>
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">
              {activeDeliveries.length} in transit
            </span>
          </div>
          <div className="space-y-3">
            {activeDeliveries.map((order) => {
              const vehicle = vehicles.find((v) => v.id === order.vehicleId);
              return (
                <div key={order.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <div>
                    <p className="text-sm font-semibold text-blue-900">{order.retailerName}</p>
                    <p className="text-xs text-blue-600 mt-0.5">{order.id} — {order.zone} Zone</p>
                  </div>
                  <div className="text-right">
                    {vehicle && (
                      <p className="text-xs font-medium text-blue-800">{vehicle.vehicleNumber}</p>
                    )}
                    {vehicle?.eta && (
                      <p className="text-xs text-blue-600 mt-0.5">ETA: {vehicle.eta}</p>
                    )}
                    <Badge status="In Transit" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pending Unassigned */}
      {pendingOrders.filter(o => !o.vehicleId).length > 0 && (
        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-4">
          <h3 className="text-sm font-semibold text-yellow-800 mb-2">
            ⚠ Unassigned Orders ({pendingOrders.filter(o => !o.vehicleId).length})
          </h3>
          <div className="space-y-2">
            {pendingOrders.filter(o => !o.vehicleId).map((order) => (
              <div key={order.id} className="flex items-center justify-between text-xs">
                <span className="text-yellow-800 font-medium">{order.retailerName}</span>
                <span className="text-yellow-600">{order.id} — No vehicle assigned</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Delivery;