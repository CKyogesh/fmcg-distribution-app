import React from "react";
import { Package, ShoppingCart, Users, Truck, TrendingUp } from "lucide-react";
import StatCard from "../common/StatCard";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";

const QuickStats = () => {
  const { inventory, orders, retailers, vehicles, getTotalRevenue, getLowStockItems } = useApp();

  const totalStock = inventory.reduce((sum, item) => sum + item.currentStock, 0);
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const activeRetailers = retailers.filter((r) => r.status === "Active").length;
  const availableVehicles = vehicles.filter((v) => v.status === "Available").length;

  const stats = [
    {
      title: "Total Stock Units",
      value: totalStock.toLocaleString(),
      subtitle: `${getLowStockItems().length} items below reorder level`,
      icon: Package,
      color: "blue",
      trend: 3.2,
    },
    {
      title: "Total Revenue",
      value: formatCurrency(getTotalRevenue()),
      subtitle: `${orders.filter((o) => o.status === "Delivered").length} completed orders`,
      icon: TrendingUp,
      color: "green",
      trend: 8.5,
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      subtitle: `${orders.filter((o) => o.status === "In Transit").length} in transit`,
      icon: ShoppingCart,
      color: pendingOrders > 3 ? "orange" : "blue",
      trend: -1.2,
    },
    {
      title: "Active Retailers",
      value: activeRetailers,
      subtitle: `${retailers.length} total partners`,
      icon: Users,
      color: "purple",
      trend: 5.1,
    },
    {
      title: "Available Vehicles",
      value: `${availableVehicles}/${vehicles.length}`,
      subtitle: `${vehicles.filter((v) => v.status === "On Route").length} currently on route`,
      icon: Truck,
      color: availableVehicles === 0 ? "red" : "green",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
      {stats.map((stat, i) => (
        <StatCard key={i} {...stat} />
      ))}
    </div>
  );
};

export default QuickStats;