import React, { useState } from "react";
import { X, Plus } from "lucide-react";
import { useApp } from "../../context/AppContext";

const categories = ["Beverages", "Snacks", "Food", "Personal Care", "Household"];
const locations = ["Warehouse A", "Warehouse B", "Warehouse C"];

const AddStockModal = ({ onClose, editItem = null }) => {
  const { addInventoryItem, updateInventory } = useApp();
  const [form, setForm] = useState({
    name: editItem?.name || "",
    category: editItem?.category || "Beverages",
    sku: editItem?.sku || "",
    currentStock: editItem?.currentStock || 0,
    reorderLevel: editItem?.reorderLevel || 100,
    maxStock: editItem?.maxStock || 1000,
    unit: editItem?.unit || "units",
    location: editItem?.location || "Warehouse A",
    pricePerUnit: editItem?.pricePerUnit || 0,
    supplier: editItem?.supplier || "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      currentStock: parseInt(form.currentStock),
      reorderLevel: parseInt(form.reorderLevel),
      maxStock: parseInt(form.maxStock),
      pricePerUnit: parseFloat(form.pricePerUnit),
    };

    if (editItem) {
      updateInventory(editItem.id, data);
    } else {
      addInventoryItem(data);
    }
    onClose();
  };

  const fields = [
    { label: "Product Name*", key: "name", type: "text", required: true },
    { label: "SKU*", key: "sku", type: "text", required: true },
    { label: "Current Stock", key: "currentStock", type: "number" },
    { label: "Reorder Level", key: "reorderLevel", type: "number" },
    { label: "Max Stock", key: "maxStock", type: "number" },
    { label: "Unit (e.g. bottles)", key: "unit", type: "text" },
    { label: "Price Per Unit ($)", key: "pricePerUnit", type: "number" },
    { label: "Supplier", key: "supplier", type: "text" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-slate-800">{editItem ? "Edit Product" : "Add New Product"}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {fields.map(({ label, key, type, required }) => (
              <div key={key} className={key === "name" || key === "supplier" ? "col-span-2" : ""}>
                <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                  required={required}
                  step={type === "number" ? "0.01" : undefined}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Location</label>
              <select
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {locations.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-700 text-white py-2.5 rounded-xl font-medium hover:bg-blue-800 transition-colors"
            >
              {editItem ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStockModal;