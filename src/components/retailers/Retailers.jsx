import React, { useState, useMemo } from "react";
import { Search, Users, TrendingUp, Star } from "lucide-react";
import { useApp } from "../../context/AppContext";
import RetailerCard from "./RetailerCard";
import { formatCurrency } from "../../utils/helpers";

const Retailers = () => {
  const { retailers } = useApp();
  const [search, setSearch] = useState("");
  const [zone, setZone] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("performance");

  const zones = ["All", ...new Set(retailers.map((r) => r.zone))];

  const filtered = useMemo(() => {
    let list = retailers.filter((r) => {
      const matchSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.contact.toLowerCase().includes(search.toLowerCase()) ||
        r.zone.toLowerCase().includes(search.toLowerCase());
      const matchZone = zone === "All" || r.zone === zone;
      const matchStatus = statusFilter === "All" || r.status === statusFilter;
      return matchSearch && matchZone && matchStatus;
    });

    return list.sort((a, b) => {
      if (sortBy === "performance") return b.performanceScore - a.performanceScore;
      if (sortBy === "revenue") return b.totalRevenue - a.totalRevenue;
      if (sortBy === "orders") return b.totalOrders - a.totalOrders;
      return a.name.localeCompare(b.name);
    });
  }, [retailers, search, zone, statusFilter, sortBy]);

  const totalRevenue = retailers.reduce((s, r) => s + r.totalRevenue, 0);
  const avgPerformance = Math.round(retailers.reduce((s, r) => s + r.performanceScore, 0) / retailers.length);

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Retailer Management</h2>
        <p className="text-slate-500 text-sm">{retailers.length} registered retail partners</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Partners", value: retailers.length, icon: Users },
          { label: "Active Retailers", value: retailers.filter((r) => r.status === "Active").length, icon: TrendingUp },
          { label: "Total Revenue", value: formatCurrency(totalRevenue), icon: TrendingUp },
          { label: "Avg Performance", value: `${avgPerformance}%`, icon: Star },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-lg font-bold text-slate-800 mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search retailers, contacts, zones..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {zones.map((z) => (
            <button
              key={z}
              onClick={() => setZone(z)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                zone === z ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {z}
            </button>
          ))}
          <div className="border-l border-slate-200 mx-1" />
          {["All", "Active", "Inactive"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s ? "bg-green-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
          <div className="border-l border-slate-200 mx-1" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 border-none outline-none cursor-pointer"
          >
            <option value="performance">Sort: Performance</option>
            <option value="revenue">Sort: Revenue</option>
            <option value="orders">Sort: Orders</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-700">{filtered.length}</span> retailers
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((retailer) => (
          <RetailerCard key={retailer.id} retailer={retailer} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No retailers found</p>
        </div>
      )}
    </div>
  );
};

export default Retailers;