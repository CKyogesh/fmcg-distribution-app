import { useEffect } from "react";
import { useApp } from "../context/AppContext";

export const useRealTimeUpdates = () => {
  const { inventory, addNotification } = useApp();

  useEffect(() => {
    const interval = setInterval(() => {
      const lowItems = inventory.filter(
        (item) => item.currentStock <= item.reorderLevel
      );
      if (lowItems.length > 0 && Math.random() > 0.7) {
        const randomLow = lowItems[Math.floor(Math.random() * lowItems.length)];
        addNotification(
          "warning",
          `⚠ Stock Alert: ${randomLow.name} has ${randomLow.currentStock} ${randomLow.unit} remaining`
        );
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [inventory, addNotification]);
};