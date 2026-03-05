import { useState } from "react";
import { MdAdd } from "react-icons/md";

export default function CustomFittingInput({ setOrders }) {

  const [name, setName] = useState("");

  return (
    <div className="flex gap-2">

      <input
        placeholder="Enter custom fitting name"
        className="flex-1 border rounded-lg px-3 py-2"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <button
        onClick={() => {
          if (!name.trim()) return;
          setOrders(prev => [...prev, { label: name, qty: 1 }]);
          setName("");
        }}
        className="bg-black text-white px-4 rounded-lg flex items-center gap-1"
      >
        <MdAdd />
        Add
      </button>

    </div>
  );
}
