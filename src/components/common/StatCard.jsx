import React from "react";

const StatCard = ({ title, value, subtitle, icon: Icon, color, trend }) => {
  const colorMap = {
    blue: {
      bg: "bg-blue-50",
      icon: "text-blue-600",
      border: "border-blue-100",
      accent: "bg-blue-600",
    },
    green: {
      bg: "bg-green-50",
      icon: "text-green-600",
      border: "border-green-100",
      accent: "bg-green-600",
    },
    orange: {
      bg: "bg-orange-50",
      icon: "text-orange-600",
      border: "border-orange-100",
      accent: "bg-orange-600",
    },
    red: {
      bg: "bg-red-50",
      icon: "text-red-600",
      border: "border-red-100",
      accent: "bg-red-600",
    },
    purple: {
      bg: "bg-purple-50",
      icon: "text-purple-600",
      border: "border-purple-100",
      accent: "bg-purple-600",
    },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <div className={`bg-white rounded-xl p-5 border ${c.border} card-hover shadow-sm`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-slate-500 font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mb-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          {trend && (
            <p
              className={`text-xs font-medium mt-1 ${
                trend > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}% this week
            </p>
          )}
        </div>
        <div className={`${c.bg} p-3 rounded-xl`}>
          <Icon className={`w-6 h-6 ${c.icon}`} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;