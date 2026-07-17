import React, { useState, useMemo } from "react";
import { Plus, Search, TrendingUp, ShoppingCart, Clock, CheckCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import OrderCard from "./OrderCard";
import NewOrderModal from "./NewOrderModal";
import { formatCurrency } from "../../utils/helpers";

const Sales = () => {
  const { orders, getTotalRevenue } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [zoneFilter, setZoneFilter] = useState("All");

  const zones = ["All", ...new Set(orders.map((o) => o.zone))];

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = statusFilter === "All" || o.status === statusFilter;
      const matchSearch =
        o.retailerName.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase());
      const matchZone = zoneFilter === "All" || o.zone === zoneFilter;
      return matchStatus && matchSearch && matchZone;
    });
  }, [orders, statusFilter, search, zoneFilter]);

  const stats = [
    { label: "Total Revenue", value: formatCurrency(getTotalRevenue()), icon: TrendingUp, color: "green" },
    { label: "Total Orders", value: orders.length, icon: ShoppingCart, color: "blue" },
    { label: "Pending", value: orders.filter((o) => o.status === "Pending").length, icon: Clock, color: "yellow" },
    { label: "Delivered", value: orders.filter((o) => o.status === "Delivered").length, icon: CheckCircle, color: "green" },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Sales & Orders</h2>
          <p className="text-slate-500 text-sm">{orders.length} total orders tracked</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-800 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Order
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm text-center">
            <Icon className={`w-5 h-5 text-${color}-500 mx-auto mb-1`} />
            <p className="text-xl font-bold text-slate-800">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by retailer or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", "Pending", "In Transit", "Delivered"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s}
              {s !== "All" && (
                <span className="ml-1.5 bg-white/20 px-1.5 rounded-full">
                  {orders.filter((o) => o.status === s).length}
                </span>
              )}
            </button>
          ))}
          <div className="border-l border-slate-200 mx-1" />
          {zones.map((z) => (
            <button
              key={z}
              onClick={() => setZoneFilter(z)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                zoneFilter === z ? "bg-purple-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Grid */}
      <p className="text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-700">{filtered.length}</span> orders
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No orders found</p>
        </div>
      )}

      {showModal && <NewOrderModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default Sales;