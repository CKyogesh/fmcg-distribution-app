import React from "react";
import { Calendar, MapPin, Package, ChevronDown, ChevronUp, Truck } from "lucide-react";
import { formatCurrency, formatDate } from "../../utils/helpers";
import Badge from "../common/Badge";
import { useApp } from "../../context/AppContext";
import { useState } from "react";

const statusFlow = {
  Pending: ["In Transit"],
  "In Transit": ["Delivered"],
  Delivered: [],
};

const OrderCard = ({ order }) => {
  const { updateOrderStatus } = useApp();
  const [expanded, setExpanded] = useState(false);
  const nextStatuses = statusFlow[order.status] || [];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <p className="text-sm font-bold text-slate-800">{order.retailerName}</p>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">{order.id}</p>
          </div>
          <Badge status={order.status} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs mb-3">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>Ordered: {formatDate(order.orderDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Truck className="w-3.5 h-3.5" />
            <span>Deliver: {formatDate(order.deliveryDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3.5 h-3.5" />
            <span>{order.zone} Zone</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Package className="w-3.5 h-3.5" />
            <span>{order.items.length} item{order.items.length > 1 ? "s" : ""}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-blue-700">{formatCurrency(order.totalAmount)}</span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {expanded ? "Hide" : "Details"}
          </button>
        </div>

        {expanded && (
          <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-xs">
                <span className="text-slate-600">{item.productName}</span>
                <div className="flex gap-3">
                  <span className="text-slate-400">×{item.quantity}</span>
                  <span className="font-medium text-slate-700">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {nextStatuses.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex gap-2">
            {nextStatuses.map((s) => (
              <button
                key={s}
                onClick={() => updateOrderStatus(order.id, s)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  s === "Delivered"
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                }`}
              >
                Mark as {s}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCard;