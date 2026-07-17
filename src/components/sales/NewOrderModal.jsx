import React, { useState } from "react";
import { X, Plus, Trash2, ShoppingCart } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";

const NewOrderModal = ({ onClose }) => {
  const { retailers, inventory, addOrder } = useApp();
  const [selectedRetailer, setSelectedRetailer] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [items, setItems] = useState([{ productId: "", quantity: 1 }]);

  const activeRetailers = retailers.filter((r) => r.status === "Active");

  const addItem = () => setItems((p) => [...p, { productId: "", quantity: 1 }]);
  const removeItem = (i) => setItems((p) => p.filter((_, idx) => idx !== i));
  const updateItem = (i, field, value) =>
    setItems((p) => p.map((item, idx) => idx === i ? { ...item, [field]: value } : item));

  const getTotal = () => {
    return items.reduce((sum, item) => {
      const product = inventory.find((p) => p.id === parseInt(item.productId));
      return sum + (product ? product.pricePerUnit * parseInt(item.quantity || 0) : 0);
    }, 0);
  };

  const handleRetailerChange = (retailerId) => {
    setSelectedRetailer(retailerId);
    const retailer = retailers.find((r) => r.id === parseInt(retailerId));
    if (retailer) setSelectedZone(retailer.zone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const retailer = retailers.find((r) => r.id === parseInt(selectedRetailer));
    const orderItems = items
      .filter((i) => i.productId)
      .map((i) => {
        const product = inventory.find((p) => p.id === parseInt(i.productId));
        return {
          productId: parseInt(i.productId),
          productName: product?.name,
          quantity: parseInt(i.quantity),
          price: product?.pricePerUnit,
        };
      });

    addOrder({
      retailerId: retailer.id,
      retailerName: retailer.name,
      items: orderItems,
      totalAmount: getTotal(),
      deliveryDate,
      zone: selectedZone,
      vehicleId: null,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-slate-800">New Order</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Retailer */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Retailer*</label>
            <select
              required
              value={selectedRetailer}
              onChange={(e) => handleRetailerChange(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a retailer</option>
              {activeRetailers.map((r) => (
                <option key={r.id} value={r.id}>{r.name} — {r.zone} Zone</option>
              ))}
            </select>
          </div>

          {/* Delivery Date */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Delivery Date*</label>
            <input
              type="date"
              required
              value={deliveryDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Order Items */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-slate-600">Order Items*</label>
              <button
                type="button"
                onClick={addItem}
                className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
              >
                <Plus className="w-3 h-3" /> Add Item
              </button>
            </div>
            <div className="space-y-2">
              {items.map((item, i) => {
                const product = inventory.find((p) => p.id === parseInt(item.productId));
                return (
                  <div key={i} className="flex gap-2 items-start">
                    <select
                      required
                      value={item.productId}
                      onChange={(e) => updateItem(i, "productId", e.target.value)}
                      className="flex-1 border border-slate-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select product</option>
                      {inventory.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (Stock: {p.currentStock})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      max={product?.currentStock || 9999}
                      value={item.quantity}
                      onChange={(e) => updateItem(i, "quantity", e.target.value)}
                      className="w-20 border border-slate-200 rounded-lg px-2 py-2 text-xs text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(i)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Total */}
          <div className="bg-blue-50 rounded-xl p-3 flex justify-between items-center">
            <span className="text-sm font-medium text-blue-800">Order Total</span>
            <span className="text-lg font-bold text-blue-900">{formatCurrency(getTotal())}</span>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl font-medium hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!selectedRetailer || items.every((i) => !i.productId)}
              className="flex-1 bg-blue-700 text-white py-2.5 rounded-xl font-medium hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewOrderModal;