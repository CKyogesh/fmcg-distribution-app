import React from "react";
import { MapPin, Pencil, Package } from "lucide-react";
import { getStockStatus, formatCurrency } from "../../utils/helpers";
import Badge from "../common/Badge";

const InventoryCard = ({ item, onEdit }) => {
  const { status } = getStockStatus(item.currentStock, item.reorderLevel, item.maxStock);
  const percentage = Math.round((item.currentStock / item.maxStock) * 100);

  const barColor = {
    Critical: "bg-red-500",
    Low: "bg-yellow-500",
    Normal: "bg-blue-500",
    High: "bg-green-500",
  }[status] || "bg-blue-500";

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 card-hover">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-start gap-3">
          <div className="bg-blue-50 p-2 rounded-lg flex-shrink-0">
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 leading-tight">{item.name}</p>
            <p className="text-xs text-slate-400 mt-0.5">{item.sku}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge status={status} />
          <button
            onClick={() => onEdit(item)}
            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Stock Progress */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-slate-500">Stock Level</span>
          <span className="text-xs font-bold text-slate-700">
            {item.currentStock.toLocaleString()} / {item.maxStock.toLocaleString()} {item.unit}
          </span>
        </div>
        <div className="progress-bar">
          <div className={`progress-fill ${barColor}`} style={{ width: `${Math.max(percentage, 2)}%` }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-slate-400">Reorder: {item.reorderLevel}</span>
          <span className="text-xs text-slate-400">{percentage}% full</span>
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-slate-50 rounded-lg p-2">
          <p className="text-slate-400">Category</p>
          <p className="font-medium text-slate-700 mt-0.5">{item.category}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-2">
          <p className="text-slate-400">Price/Unit</p>
          <p className="font-medium text-slate-700 mt-0.5">{formatCurrency(item.pricePerUnit)}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 mt-2.5">
        <MapPin className="w-3 h-3 text-slate-400" />
        <span className="text-xs text-slate-500">{item.location}</span>
        <span className="text-slate-300 mx-1">•</span>
        <span className="text-xs text-slate-500">{item.supplier}</span>
      </div>
    </div>
  );
};

export default InventoryCard;