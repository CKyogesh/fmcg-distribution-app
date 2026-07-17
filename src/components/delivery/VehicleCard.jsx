import React from "react";
import { Phone, MapPin, Fuel, Clock, Package } from "lucide-react";
import Badge from "../common/Badge";
import { useApp } from "../../context/AppContext";

const VehicleCard = ({ vehicle }) => {
  const { updateVehicleStatus, orders } = useApp();
  const assignedOrder = orders.find((o) => o.id === vehicle.currentOrderId);

  const fuelColor =
    vehicle.fuelLevel >= 70 ? "text-green-600" :
    vehicle.fuelLevel >= 40 ? "text-yellow-600" : "text-red-600";

  const nextStatuses = {
    Available: [],
    Loading: ["On Route"],
    "On Route": ["Available"],
  };

  const next = nextStatuses[vehicle.status] || [];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 card-hover">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 text-lg">{vehicle.vehicleNumber}</span>
            <Badge status={vehicle.status} />
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{vehicle.type} — Capacity: {vehicle.capacity}</p>
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${fuelColor}`}>
          <Fuel className="w-3.5 h-3.5" />
          {vehicle.fuelLevel}%
        </div>
      </div>

      {/* Driver */}
      <div className="bg-slate-50 rounded-lg p-3 mb-3">
        <p className="text-xs text-slate-400 mb-1">Driver</p>
        <p className="text-sm font-semibold text-slate-800">{vehicle.driver}</p>
        <a
          href={`tel:${vehicle.driverPhone}`}
          className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 mt-1"
        >
          <Phone className="w-3 h-3" />
          {vehicle.driverPhone}
        </a>
      </div>

      {/* Location & ETA */}
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span>{vehicle.currentLocation}</span>
        </div>
        {vehicle.eta && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>ETA: {vehicle.eta}</span>
          </div>
        )}
        {assignedOrder && (
          <div className="flex items-center gap-2 text-xs text-blue-600">
            <Package className="w-3.5 h-3.5" />
            <span>{assignedOrder.id} — {assignedOrder.retailerName}</span>
          </div>
        )}
      </div>

      {/* Fuel Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>Fuel Level</span>
          <span>{vehicle.fuelLevel}%</span>
        </div>
        <div className="progress-bar">
          <div
            className={`progress-fill ${
              vehicle.fuelLevel >= 70 ? "bg-green-500" :
              vehicle.fuelLevel >= 40 ? "bg-yellow-500" : "bg-red-500"
            }`}
            style={{ width: `${vehicle.fuelLevel}%` }}
          />
        </div>
      </div>

      {/* Actions */}
      {next.length > 0 && (
        <div className="flex gap-2 pt-2 border-t border-slate-100">
          {next.map((status) => (
            <button
              key={status}
              onClick={() =>
                updateVehicleStatus(vehicle.id, {
                  status,
                  currentLocation: status === "Available" ? "Warehouse A" : vehicle.currentLocation,
                  currentOrderId: status === "Available" ? null : vehicle.currentOrderId,
                  eta: status === "Available" ? null : vehicle.eta,
                })
              }
              className="flex-1 py-1.5 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg text-xs font-medium transition-colors"
            >
              → {status}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default VehicleCard;