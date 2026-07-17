import React, { useState, useMemo } from "react";
import { Search, Plus, Filter, Package, AlertTriangle, TrendingDown } from "lucide-react";
import { useApp } from "../../context/AppContext";
import InventoryCard from "./InventoryCard";
import AddStockModal from "./AddStockModal";

const categories = ["All", "Beverages", "Snacks", "Food", "Personal Care", "Household"];
const locations = ["All Locations", "Warehouse A", "Warehouse B", "Warehouse C"];

const Inventory = () => {
  const { inventory, getLowStockItems } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All Locations");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const filtered = useMemo(() => {
    return inventory.filter((item) => {
      const matchSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase()) ||
        item.supplier.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || item.category === category;
      const matchLocation = location === "All Locations" || item.location === location;
      const isLow = item.currentStock <= item.reorderLevel;
      const matchStatus =
        statusFilter === "All" ||
        (statusFilter === "Low Stock" && isLow) ||
        (statusFilter === "Normal" && !isLow);
      return matchSearch && matchCategory && matchLocation && matchStatus;
    });
  }, [inventory, search, category, location, statusFilter]);

  const totalValue = inventory.reduce((s, i) => s + i.currentStock * i.pricePerUnit, 0);

  const handleEdit = (item) => {
    setEditItem(item);
    setShowModal(true);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Inventory Management</h2>
          <p className="text-slate-500 text-sm">
            {inventory.length} products across {[...new Set(inventory.map(i => i.location))].length} locations
          </p>
        </div>
        <button
          onClick={() => { setEditItem(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-800 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Products", value: inventory.length, icon: Package, color: "blue" },
          { label: "Low Stock Items", value: getLowStockItems().length, icon: AlertTriangle, color: "red" },
          { label: "Total Units", value: inventory.reduce((s, i) => s + i.currentStock, 0).toLocaleString(), icon: TrendingDown, color: "green" },
          { label: "Stock Value", value: `$${(totalValue / 1000).toFixed(1)}K`, icon: Package, color: "purple" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
            <p className="text-xs text-slate-500">{label}</p>
            <p className={`text-xl font-bold mt-0.5 text-${color}-700`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, SKU, or supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                category === cat ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="border-l border-slate-200 mx-1" />
          {["All", "Low Stock", "Normal"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s
                  ? s === "Low Stock" ? "bg-red-600 text-white" : "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filtered.length}</span> products
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <InventoryCard key={item.id} item={item} onEdit={handleEdit} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Filter className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No products match your filters</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {showModal && (
        <AddStockModal
          onClose={() => { setShowModal(false); setEditItem(null); }}
          editItem={editItem}
        />
      )}
    </div>
  );
};

export default Inventory;