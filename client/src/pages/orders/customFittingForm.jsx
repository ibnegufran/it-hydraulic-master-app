import { useState } from "react";

function CustomFittingForm({ addItem }) {

  const [name,setName] = useState("");
  const [qty,setQty] = useState(1);

  return (
    <div className="border p-3 rounded mb-4">

      <p className="font-semibold">Add Custom Fitting</p>

      <input
        className="border w-full p-2 my-2"
        placeholder="eg. 3/8 teflon 20-OD"
        value={name}
        onChange={e=>setName(e.target.value)}
      />

      <input
        type="number"
        className="border w-24 p-2"
        value={qty}
        min={1}
        onChange={e=>setQty(+e.target.value)}
      />

      <button
        className="bg-black text-white px-3 py-2 ml-3 rounded"
        onClick={()=>{
          if(!name) return;
          addItem({name,qty});
          setName("");
          setQty(1);
        }}
      >
        Add
      </button>

    </div>
  );
}

export default CustomFittingForm;
