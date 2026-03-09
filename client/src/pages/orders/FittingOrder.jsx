import { useEffect, useState } from "react";
// import TemplateOrderList from "./components/TemplateList";
// import ReminderSelector from "./components/ReminderSelector";
// import CustomFittingInput from "./components/CustomFittingInput";
import { MdAdd } from "react-icons/md";
import TemplateOrderList from "./TemplateList";
import CustomFittingInput from "./CustomFittingInput";
import FittingFinder from "../PriceFinder/FittingFinder";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import FittingSelector from "./FittingSelector";
import QuotationPreview from "./QuotationPreview";
import { generateOrderPDF } from "../../utils/generateOrderPDF";
export default function FittingOrder() {
const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("fittingOrders");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
const [showQuote, setShowQuote] = useState(false);

  // ---- SAVE TO LOCAL STORAGE ----
  useEffect(() => {
    localStorage.setItem("fittingOrders", JSON.stringify(orders));
  }, [orders]);
  const [fittingDrop, setFittingDrop] = useState(false);


  return (
    <div className="mt-6 space-y-6 max-w-300 mx-auto px-4 md:w-[60vw]">

        {/* FITTING FINDER */}
<div className="flex justify-between  items-center mb-4 shadow-lg p-4 rounded-md border border-gray-200" onClick={()=>setFittingDrop(!fittingDrop)}>
    
    <h4 className="font-bold text-lg">Add Fitting</h4>
    {fittingDrop ? <IoIosArrowUp size={20} /> : <IoIosArrowDown size={20} />}

</div>
       
      {/* TEMPLATE SECTION */}
      {fittingDrop && (
        <FittingSelector setOrders={setOrders} />
      )}
      <TemplateOrderList orders={orders} setOrders={setOrders} />

      {/* ADD REMINDER FITTINGS */}
      {/* <ReminderSelector setOrders={setOrders} /> */}

      {/* CUSTOM ENTRY */}
      <CustomFittingInput setOrders={setOrders} />

      {/* CREATE BUTTON */}
      <button
        onClick={() => setShowQuote(!showQuote)}
        className="w-full bg-black text-white py-3 rounded-lg text-lg font-bold"
      >
        {showQuote ? "Hide Quotation" : "Generate Quotation"}
      </button>

      {/* REAL-TIME  */}
      {showQuote && <QuotationPreview orders={orders} />}

<button
  onClick={() => generateOrderPDF(orders, "unique hydraulics")}
  className="my-4 w-full bg-yellow-500 text-black py-3 rounded-lg text-lg font-bold"
>
  Finalize Unique Order
</button>

<button
  onClick={() => generateOrderPDF(orders, "sajju")}
  className="my-2 w-full bg-black text-white py-3 rounded-lg text-lg font-bold"
>
  Finalize Sajju Order
</button>

    </div>
  );
}
