import { calcTotals } from "../../utils/calcQuotation";
import { generateQuotationPDF } from "../../utils/generateQuotationPDF";

export default function QuotationPreview({ orders }) {

  const totals = calcTotals(orders);

  return (
    <div className="space-y-6">

      {/* UNIQUE CARD */}
      <div className="p-4 rounded-xl border shadow bg-white">
        <h3 className="font-bold text-lg mb-2 text-yellow-600">
          UNIQUE HYDRAULIC
        </h3>

        <p>Subtotal: ₹{totals.unique.subtotal.toFixed(2)}</p>
        <p>GST 18%: ₹{totals.unique.gst.toFixed(2)}</p>

        <p className="font-bold text-lg mt-2">
          Total: ₹{totals.unique.total.toFixed(2)}
        </p>

        <button
          onClick={() => generateQuotationPDF(orders, "unique")}
          className="mt-4 w-[60vw] md:w-[20vw] bg-yellow-500 text-black py-2 rounded-lg font-semibold"
        >
          Download Unique Quotation
        </button>
      </div>

      {/* SAJJU CARD */}
      <div className="p-4 rounded-xl border shadow bg-white">
        <h3 className="font-bold text-lg mb-2 text-blue-600">
          SAJJU
        </h3>

        <p className="font-bold text-lg">
          Total: ₹{totals.sajju.total.toFixed(2)}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          * Missing prices auto-filled from Unique
        </p>

        <button
          onClick={() => generateQuotationPDF(orders, "sajju")}
          className="mt-4 w-[60vw] md:w-[20vw] bg-black text-white py-2 rounded-lg font-semibold"
        >
          Download Sajju Quotation
        </button>
      </div>

    </div>
  );
}