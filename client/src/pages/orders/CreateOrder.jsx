import { useState } from "react";
import FittingOrder from "./FittingOrder";
import { MdShoppingCart } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function CreateOrder() {
  const [mode, setMode] = useState(null);
  const navigate=useNavigate();

  return (
    <div className="p-4 max-w-3xl mx-auto min-h-[80vh] flex flex-col items-center justify-center ">

      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <MdShoppingCart size={26} />
        Create Order
      </h2>

      {!mode && (
        <div className="grid grid-cols-2 gap-4 w-full max-w-md  mx-auto">

          <button
            onClick={() => navigate('/orders/fitting')}
            className="p-5 bg-white shadow-md border border-gray-200 rounded-xl text-lg font-semibold cursor-pointer"
          >
            Fittings
          </button>

          <button
            onClick={() => navigate('/orders/fitting')}
            className="p-5 bg-white shadow-md border border-gray-200 rounded-xl text-lg font-semibold cursor-pointer"
          >
            Hose
          </button>

        </div>
      )}

      {/* {mode === "fitting" && <FittingOrder />} */}
    </div>
  );
}
