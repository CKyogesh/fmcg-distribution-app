export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatTimeAgo = (isoString) => {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "Just now";
};

export const getStockStatus = (current, reorderLevel, maxStock) => {
  const percentage = (current / maxStock) * 100;
  if (current <= reorderLevel) return { status: "Critical", color: "red" };
  if (percentage < 30) return { status: "Low", color: "yellow" };
  if (percentage < 70) return { status: "Normal", color: "blue" };
  return { status: "High", color: "green" };
};

export const getStatusColor = (status) => {
  const colors = {
    Delivered: { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
    "In Transit": { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
    Pending: { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-500" },
    Available: { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
    Loading: { bg: "bg-orange-100", text: "text-orange-800", dot: "bg-orange-500" },
    "On Route": { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
    Active: { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
    Inactive: { bg: "bg-gray-100", text: "text-gray-800", dot: "bg-gray-400" },
    Critical: { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-500" },
    Low: { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-500" },
    Normal: { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
    High: { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  };
  return colors[status] || { bg: "bg-gray-100", text: "text-gray-800", dot: "bg-gray-400" };
};

export const calculatePerformanceColor = (score) => {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-600";
};

export const getNotificationColor = (type) => {
  const colors = {
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
    error: "bg-red-50 border-red-200 text-red-800",
    success: "bg-green-50 border-green-200 text-green-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };
  return colors[type] || colors.info;
};