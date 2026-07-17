import React from "react";
import { Clock, ShoppingCart, Package, Truck, Users } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency, formatTimeAgo } from "../../utils/helpers";
import Badge from "../common/Badge";

const ActivityFeed = () => {
  const { orders, inventory, getLowStockItems } = useApp();

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
    .slice(0, 5);

  const lowStockItems = getLowStockItems().slice(0, 3);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-slate-800">Recent Orders</h3>
          </div>
          <span className="text-xs text-slate-400">{orders.length} total</span>
        </div>
        <div className="divide-y divide-slate-50">
          {recentOrders.map((order) => (
            <div key={order.id} className="p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{order.retailerName}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{order.id}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">{order.items.length} items</span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs font-medium text-slate-600">{formatCurrency(order.totalAmount)}</span>
                  </div>
                </div>
                <Badge status={order.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-red-500" />
            <h3 className="font-semibold text-slate-800">Stock Alerts</h3>
          </div>
          {lowStockItems.length > 0 && (
            <span className="bg-red-100 text-red-700 text-xs font-medium px-2 py-0.5 rounded-full">
              {getLowStockItems().length} alerts
            </span>
          )}
        </div>
        <div className="divide-y divide-slate-50">
          {getLowStockItems().map((item) => {
            const percentage = Math.round((item.currentStock / item.maxStock) * 100);
            return (
              <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.sku} — {item.location}</p>
                  </div>
                  <Badge status="Critical" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 progress-bar">
                    <div
                      className="progress-fill bg-red-400"
                      style={{ width: `${Math.max(percentage, 3)}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-red-600 whitespace-nowrap">
                    {item.currentStock}/{item.maxStock}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Reorder level: {item.reorderLevel} {item.unit}
                </p>
              </div>
            );
          })}
          {getLowStockItems().length === 0 && (
            <div className="p-8 text-center">
              <Package className="w-10 h-10 text-green-400 mx-auto mb-2" />
              <p className="text-sm text-slate-500">All stock levels are healthy</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;