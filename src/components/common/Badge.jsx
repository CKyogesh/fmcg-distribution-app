import React from "react";
import { getStatusColor } from "../../utils/helpers";

const Badge = ({ status, showDot = true, size = "sm" }) => {
  const colors = getStatusColor(status);
  const sizeClasses = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${colors.bg} ${colors.text} ${sizeClasses}`}
    >
      {showDot && (
        <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
      )}
      {status}
    </span>
  );
};

export default Badge;