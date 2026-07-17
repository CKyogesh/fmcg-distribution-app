import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  initialInventory,
  initialOrders,
  initialRetailers,
  initialVehicles,
  initialNotifications,
} from "../data/initialData";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [inventory, setInventory] = useState(initialInventory);
  const [orders, setOrders] = useState(initialOrders);
  const [retailers, setRetailers] = useState(initialRetailers);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const addNotification = useCallback((type, message) => {
    setNotifications((prev) => [
      {
        id: Date.now(),
        type,
        message,
        timestamp: new Date().toISOString(),
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const updateInventory = useCallback((id, updates) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updates, lastUpdated: new Date().toISOString().split("T")[0] } : item
      )
    );
  }, []);

  const addInventoryItem = useCallback((item) => {
    setInventory((prev) => [
      ...prev,
      { ...item, id: Date.now(), lastUpdated: new Date().toISOString().split("T")[0] },
    ]);
  }, []);

  const addOrder = useCallback(
    (order) => {
      const newOrder = {
        ...order,
        id: `ORD-${Date.now()}`,
        orderDate: new Date().toISOString().split("T")[0],
        status: "Pending",
      };
      setOrders((prev) => [newOrder, ...prev]);
      addNotification("info", `New order ${newOrder.id} created for ${newOrder.retailerName}`);
    },
    [addNotification]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      addNotification("info", `Order ${orderId} status updated to ${status}`);
    },
    [addNotification]
  );

  const updateVehicleStatus = useCallback((vehicleId, updates) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === vehicleId ? { ...v, ...updates } : v))
    );
  }, []);

  // Real-time simulation: check low stock every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setInventory((prev) => {
        prev.forEach((item) => {
          if (item.currentStock <= item.reorderLevel && item.currentStock > 0) {
            // We skip adding repeated notifications for the same item in this demo
          }
        });
        return prev;
      });

      // Simulate minor stock fluctuations
      setInventory((prev) =>
        prev.map((item) => ({
          ...item,
          currentStock: Math.max(
            0,
            item.currentStock + Math.floor(Math.random() * 5 - 2)
          ),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getLowStockItems = useCallback(() => {
    return inventory.filter((item) => item.currentStock <= item.reorderLevel);
  }, [inventory]);

  const getTotalRevenue = useCallback(() => {
    return orders
      .filter((o) => o.status === "Delivered")
      .reduce((sum, o) => sum + o.totalAmount, 0);
  }, [orders]);

  const getUnreadNotifications = useCallback(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const value = {
    inventory,
    orders,
    retailers,
    vehicles,
    notifications,
    activeTab,
    sidebarOpen,
    setActiveTab,
    setSidebarOpen,
    addNotification,
    markNotificationRead,
    markAllRead,
    updateInventory,
    addInventoryItem,
    addOrder,
    updateOrderStatus,
    updateVehicleStatus,
    getLowStockItems,
    getTotalRevenue,
    getUnreadNotifications,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};