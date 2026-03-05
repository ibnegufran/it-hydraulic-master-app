import { useState } from "react";
import { fittings } from "../../data/data";

function OrderForm({ addItem }) {

  const [type, setType] = useState("bsp");
  const [subType, setSubType] = useState("r2");
  const [category, setCategory] = useState("st");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [bendQty, setBendQty] = useState(0);

  const root = fittings.uniqueHydraulic[type]?.[subType]?.[category] || {};
  const sizes = Object.keys(root);

  return (
    <div className="p-4 border rounded-lg mt-4">

      <p className="font-semibold mb-2">Add Manually</p>

      {/* Type */}
      <select value={type} onChange={e => {
        setType(e.target.value);
        setSize("");
      }} className="w-full border p-2 mb-2">
        <option value="bsp">BSP</option>
        <option value="metric">Metric</option>
        <option value="jic">JIC</option>
        <option value="orfs">ORFS</option>
        <option value="caps">Caps</option>
        <option value="flange_4sp">Flange 4SP</option>
      </select>

      {/* Subtype */}
      {["bsp","metric","jic","orfs"].includes(type) &&
        <select value={subType} onChange={e => setSubType(e.target.value)}
          className="w-full border p-2 mb-2">
          <option value="r2">R2</option>
          <option value="4sp">4SP</option>
        </select>
      }

      {/* Category */}
      {type !== "caps" &&
        <select value={category} onChange={e => setCategory(e.target.value)}
          className="w-full border p-2 mb-2">
          <option value="st">Straight</option>
          <option value="bend">Bend</option>
          <option value="male">Male</option>
        </select>
      }

      {/* Size */}
      <select value={size} onChange={e => setSize(e.target.value)}
        className="w-full border p-2 mb-2">
        <option value="">Select Size</option>
        {sizes.map(s => <option key={s}>{s}</option>)}
      </select>

      {/* Qty */}
      <input
        type="number"
        value={qty}
        min={1}
        onChange={e => setQty(+e.target.value)}
        className="w-full border p-2 mb-2"
        placeholder="Qty"
      />

      {/* Bend Qty */}
      <input
        type="number"
        value={bendQty}
        min={0}
        onChange={e => setBendQty(+e.target.value)}
        className="w-full border p-2 mb-2"
        placeholder="Bend Qty (optional)"
      />

      <button
        className="bg-black text-white w-full py-2 rounded"
        onClick={() => addItem({ type, subType, category, size, qty, bendQty })}
        disabled={!size}
      >
        Add Item
      </button>

    </div>
  );
}

export default OrderForm;
