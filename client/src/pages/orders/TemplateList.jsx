import { useEffect } from "react";
import fittingTemplates from "../../data/templates";
import OrderRow from "./OrderRow";

export default function TemplateOrderList({ orders, setOrders }) {

  // load defaults only once (first time only)
  useEffect(() => {
    setOrders(prev => {
      if (prev && prev.length > 0) return prev;
      return fittingTemplates.map(t => ({
        ...t,
        qty: t.defaultQty || 0,
        bendQty: t.defaultBendQty || 0
      }));
    });
  }, []);


  // 🟡 Add template items into existing orders
  const addTemplates = () => {
    setOrders(prev => {
      const ids = new Set(
        prev.map(
          i => `${i.type}-${i.subType || ""}-${i.category || ""}-${i.size}`
        )
      );

      const newOnes = fittingTemplates.filter(t => {
        const key = `${t.type}-${t.subType || ""}-${t.category || ""}-${t.size}`;
        return !ids.has(key);
      });

      return [
        ...prev,
        ...newOnes.map(t => ({
          ...t,
          qty: t.defaultQty || 0,
          bendQty: t.defaultBendQty || 0
        }))
      ];
    });
  };


  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-lg">Orders</h3>

        {/* 🔘 ADD TEMPLATE BUTTON */}
        <button
          onClick={addTemplates}
          className="px-3 py-2 rounded-md bg-yellow-400 font-semibold text-sm"
        >
          Add Template Fittings
        </button>
      </div>


      <div className="space-y-2">
        {orders.map((item, i) => (
          <OrderRow
            key={i}
            item={item}
            onChange={(updated) => {
              const copy = [...orders];
              copy[i] = updated;
              setOrders(copy);
            }}
            onDelete={() => {
              setOrders(orders.filter((_, idx) => idx !== i));
            }}
          />
        ))}
      </div>
    </div>
  );
}
