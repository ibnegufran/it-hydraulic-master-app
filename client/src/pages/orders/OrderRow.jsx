import { useState } from "react";
import { MdDelete } from "react-icons/md";
import { resolvePrices } from "../../utils/calcQuotation";

export default function OrderRow({ item, onChange, onDelete }) {
  const qty = Number(item.qty || 0);

  /* ===== RESOLVED PRICES (Professional way) ===== */

  const {
    unique,
    sajju,
    usedFallbackForSajju,
    usedFallbackForUnique
  } = resolvePrices(item);

  const missingBoth = !unique && !sajju;

  const [manualPrice, setManualPrice] = useState("");

  /* ===== Add Manual Price ===== */

  const handleManualAdd = () => {
    if (!manualPrice) return;

    onChange({
      ...item,
      manualPrice: Number(manualPrice)
    });

    setManualPrice("");
  };

  return (
    <div
      className={`flex flex-col md:flex-row justify-between gap-3 shadow rounded-xl p-3 bg-white ${
        missingBoth ? "border border-red-400" : ""
      }`}
    >
      {/* LEFT SECTION */}
      <div className="flex flex-col gap-1 text-sm font-lg items-center justify-center">
        <div className="flex flex-wrap gap-2 justify-start w-full items-center px-2 py-1 rounded">
          <span>{item.label}</span>
          {item.category && (
            <span className="text-gray-500">
              {item.category.toUpperCase()}
            </span>
          )}
          {item.subType === "4sp" && (
            <span className="text-yellow-600 font-semibold">4SP</span>
          )}
        </div>

        {/* INDICATORS */}
        {usedFallbackForSajju && (
          <span className="text-xs text-orange-600">
            Sajju using Unique price
          </span>
        )}

        {usedFallbackForUnique && (
          <span className="text-xs text-blue-600">
            Unique using Sajju price
          </span>
        )}
      </div>

      {/* RIGHT SECTION */}
      <div className="flex flex- md:flex-row gap-3 items-center justify-between md:items-center">

        {/* PRICE DISPLAY */}
        <div className="text-sm font-semibold whitespace-nowrap">
          <span>U: {unique ?? "—"}</span>
          <span className="mx-2 text-gray-400">|</span>
          <span>S: {sajju ?? "—"}</span>
        </div>

        {/* MANUAL PRICE INPUT */}
        {missingBoth && (
          <div className="flex gap-2 items-center">
            <input
              type="number"
              placeholder="Enter price"
              value={manualPrice}
              onChange={(e) => setManualPrice(e.target.value)}
              className="border px-2 py-1 rounded text-sm w-28"
            />
            <button
              onClick={handleManualAdd}
              className="bg-black text-white px-3 py-1 rounded text-sm"
            >
              Add
            </button>
            <span className="text-xs text-red-600">
              Price Not Found
            </span>
          </div>
        )}

        {/* QTY INPUT */}
        <input
          type="number"
          value={item.qty}
          onChange={(e) =>
            onChange({ ...item, qty: Number(e.target.value) })
          }
          className="w-20 border rounded-lg px-2 py-1 text-center"
        />

        {/* DELETE */}
        <button onClick={onDelete}>
          <MdDelete className="text-red-500 cursor-pointer" size={28} />
        </button>
      </div>
    </div>
  );
}