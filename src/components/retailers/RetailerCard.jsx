import React from "react";
import { Phone, Mail, MapPin, Star, TrendingUp } from "lucide-react";
import { formatCurrency, formatDate, calculatePerformanceColor } from "../../utils/helpers";
import Badge from "../common/Badge";

const RetailerCard = ({ retailer }) => {
  const perf = retailer.performanceScore;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 card-hover">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <h3 className="font-bold text-slate-800">{retailer.name}</h3>
          <p className="text-sm text-slate-500 mt-0.5">{retailer.contact}</p>
        </div>
        <Badge status={retailer.status} />
      </div>

      {/* Performance Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-yellow-500" />
            <span className="text-xs font-medium text-slate-600">Performance</span>
          </div>
          <span className={`text-sm font-bold ${calculatePerformanceColor(perf)}`}>{perf}%</span>
        </div>
        <div className="progress-bar">
          <div
            className={`progress-fill ${
              perf >= 80 ? "bg-green-500" : perf >= 60 ? "bg-yellow-500" : "bg-red-500"
            }`}
            style={{ width: `${perf}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-slate-50 rounded-lg p-2.5">
          <p className="text-xs text-slate-400">Total Orders</p>
          <p className="text-lg font-bold text-slate-800 mt-0.5">{retailer.totalOrders}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-2.5">
          <p className="text-xs text-slate-400">Total Revenue</p>
          <p className="text-lg font-bold text-slate-800 mt-0.5">{formatCurrency(retailer.totalRevenue)}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-2.5">
          <p className="text-xs text-slate-400">Credit Limit</p>
          <p className="text-sm font-bold text-blue-700 mt-0.5">{formatCurrency(retailer.creditLimit)}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-2.5">
          <p className="text-xs text-slate-400">Last Order</p>
          <p className="text-sm font-bold text-slate-700 mt-0.5">{formatDate(retailer.lastOrderDate)}</p>
        </div>
      </div>

      {/* Contact */}
      <div className="space-y-1.5 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Phone className="w-3.5 h-3.5 text-slate-400" />
          <a href={`tel:${retailer.phone}`} className="hover:text-blue-600 transition-colors">
            {retailer.phone}
          </a>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Mail className="w-3.5 h-3.5 text-slate-400" />
          <a href={`mailto:${retailer.email}`} className="hover:text-blue-600 transition-colors truncate">
            {retailer.email}
          </a>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span className="truncate">{retailer.address}</span>
        </div>
      </div>

      {/* Zone Badge */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium border border-blue-100">
          {retailer.zone} Zone
        </span>
        {perf >= 80 && (
          <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full font-medium border border-yellow-100">
            ⭐ Top Performer
          </span>
        )}
      </div>
    </div>
  );
};

export default RetailerCard;