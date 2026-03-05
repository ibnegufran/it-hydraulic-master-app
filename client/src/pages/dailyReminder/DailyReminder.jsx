import { useState, useEffect } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import FittingSelector from "../orders/FittingSelector";

export default function DailyReminder() {

  const [activeTab, setActiveTab] = useState("add");
  const [quickOpen, setQuickOpen] = useState(false);

  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem("dailyReminders");
    return saved ? JSON.parse(saved) : [];
  });

  const [items, setItems] = useState([]);

  useEffect(() => {
    localStorage.setItem("dailyReminders", JSON.stringify(reminders));
  }, [reminders]);

  const today = new Date().toISOString().split("T")[0];

  /* =========================
     QUICK ITEMS STRUCTURE
  ========================== */

  const quickItems = [
  // CAPS (R2)
  { label: "1/8 Cap", type: "caps", subType: "r2", size: "1/8" },
  { label: "1/4 Cap", type: "caps", subType: "r2", size: "1/4" },
  { label: "3/8 Cap", type: "caps", subType: "r2", size: "3/8" },
  { label: "1/2 Cap", type: "caps", subType: "r2", size: "1/2" },
  { label: "5/8 Cap", type: "caps", subType: "r2", size: "5/8" },
  { label: "3/4 Cap", type: "caps", subType: "r2", size: "3/4" },
  { label: "1 Cap", type: "caps", subType: "r2", size: "1" },

  // BSP ST
  { label: "1/4x1/4 ST", type: "bsp", subType: "r2", category: "st", size: "1/4x1/4" },
  { label: "3/8x3/8 ST", type: "bsp", subType: "r2", category: "st", size: "3/8x3/8" },
  { label: "3/8x1/2 ST", type: "bsp", subType: "r2", category: "st", size: "3/8x1/2" },
  { label: "1/2x1/2 ST", type: "bsp", subType: "r2", category: "st", size: "1/2x1/2" },
  { label: "1/2x5/8 ST", type: "bsp", subType: "r2", category: "st", size: "1/2x5/8" },
  { label: "5/8x5/8 ST", type: "bsp", subType: "r2", category: "st", size: "5/8x5/8" },
  { label: "5/8x3/4 ST", type: "bsp", subType: "r2", category: "st", size: "5/8x3/4" },

  { label: "3/4x3/4 ST", type: "bsp", subType: "r2", category: "st", size: "3/4x3/4" },
  { label: "3/4x1 ST", type: "bsp", subType: "r2", category: "st", size: "3/4x1" },

  { label: "1x1 ST", type: "bsp", subType: "r2", category: "st", size: "1x1" },

  // BSP BEND
   { label: "1/4x1/4 bend", type: "bsp", subType: "r2", category: "bend", size: "1/4x1/4" },
  { label: "3/8x3/8 bend", type: "bsp", subType: "r2", category: "bend", size: "3/8x3/8" },
  { label: "3/8x1/2 bend", type: "bsp", subType: "r2", category: "bend", size: "3/8x1/2" },
  { label: "1/2x1/2 bend", type: "bsp", subType: "r2", category: "bend", size: "1/2x1/2" },
  { label: "1/2x5/8 bend", type: "bsp", subType: "r2", category: "bend", size: "1/2x5/8" },
  { label: "5/8x5/8 bend", type: "bsp", subType: "r2", category: "bend", size: "5/8x5/8" },
  { label: "5/8x3/4 bend", type: "bsp", subType: "r2", category: "bend", size: "5/8x3/4" },

  { label: "3/4x3/4 bend", type: "bsp", subType: "r2", category: "bend", size: "3/4x3/4" },
  { label: "3/4x1 bend", type: "bsp", subType: "r2", category: "bend", size: "3/4x1" },

  { label: "1x1 bend", type: "bsp", subType: "r2", category: "bend", size: "1x1" },
];

  /* =========================
     SAVE REMINDER
  ========================== */

  const saveReminder = () => {
    if (items.length === 0) return;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    setReminders(prev => [
      ...prev,
      {
        id: Date.now(),
        date: tomorrow.toISOString().split("T")[0],
        items
      }
    ]);

    setItems([]);
    setActiveTab("view");
  };

  return (
    <div
      className="min-h-screen px-2 md:w-[60vw] mx-auto bg-gray-50"
      style={{ fontFamily: "var(--font-sans)" }}
    >

      {/* HEADER */}
      <div className="p-4 ">
        <h2
          className="text-xl font-bold"
          style={{ color: "var(--color-secondary)" }}
        >
          Daily Reminder
        </h2>
      </div>

      {/* TABS */}
      <div className="flex border text-sm font-semibold border-gray-600 rounded-2xl overflow-x-hidden">
        <button
          onClick={() => setActiveTab("add")}
          className={`flex-1 py-3 ${
            activeTab === "add"
              ? "border-b-2 bg-primary"
              : "text-gray-500 "
          }`}
          style={{
            borderColor: activeTab === "add"
              ? "var(--color-primary) "
              : ""
          }}
        >
          Add
        </button>

        <button
          onClick={() => setActiveTab("view")}
          className={`flex-1 py-3 ${
            activeTab === "view"
              ? "border-b-2 bg-primary"
              : "text-gray-500"
          }`}
          style={{
            borderColor: activeTab === "view"
              ? "var(--color-primary)"
              : ""
          }}
        >
          View
        </button>
      </div>

      <div className="p-4 space-y-6">

        {/* ================= ADD TAB ================= */}
        {activeTab === "add" && (
          <>
            {/* QUICK DROPDOWN */}
            <div className="border rounded-xl shadow-sm">
              <button
                onClick={() => setQuickOpen(!quickOpen)}
                className="w-full flex justify-between items-center p-3 font-semibold"
              >
                Quick Add
                {quickOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
              </button>

              {quickOpen && (
                <div className="grid grid-cols-2 gap-2 p-3">
                  {quickItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setItems(prev => [...prev, { ...item, qty: 1 }])
                      }
                      className="text-xs py-2 px-2 bg-primary rounded-lg transition-all duration-200 hover:bg-yellow-400"
                     
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* FITTING SELECTOR */}
            <div>
              <h3 className="font-semibold mb-2">Add From Selector</h3>
              <FittingSelector
                setOrders={(fitting) =>
                  setItems(prev => [...prev, fitting])
                }
              />
            </div>

            {/* CUSTOM INPUT */}
            <CustomInput setItems={setItems} />

            {/* PREVIEW */}
            <div className="bg-gray-100 p-3 rounded-xl">
              <h4 className="font-semibold mb-2">Tomorrow Items</h4>

              {items.length === 0 && (
                <p className="text-sm text-gray-500">
                  No items added
                </p>
              )}

              {items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span>{item.label}</span>
                  <span>Qty: {item.qty}</span>
                </div>
              ))}
            </div>

            <button
              onClick={saveReminder}
              className="w-full py-3 rounded-xl font-bold"
              style={{
                background: "var(--color-secondary)",
                color: "white"
              }}
            >
              Save Tomorrow Reminder
            </button>
          </>
        )}

        {/* ================= VIEW TAB ================= */}
        {activeTab === "view" && (
          <div className="space-y-4">
            {reminders.length === 0 && (
              <p>No reminders yet.</p>
            )}

            {reminders.map(reminder => (
              <div
                key={reminder.id}
                className="p-4 rounded-xl shadow-sm"
                style={{
                  background:
                    reminder.date === today
                      ? "var(--color-primary)"
                      : "#fff"
                }}
              >
                <p
                  className="font-bold mb-2"
                  style={{
                    color:
                      reminder.date === today
                        ? "black"
                        : "var(--color-secondary)"
                  }}
                >
                  {reminder.date === today
                    ? "Today's Reminder"
                    : reminder.date}
                </p>

                {reminder.items.map((item, i) => (
                  <p key={i} className="text-sm">
                    • {item.label} (Qty: {item.qty})
                  </p>
                ))}

                <button
                  onClick={() =>
                    setReminders(
                      reminders.filter(r => r.id !== reminder.id)
                    )
                  }
                  className="text-red-600 text-xs mt-2"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

/* ================= CUSTOM INPUT ================= */

function CustomInput({ setItems }) {
  const [custom, setCustom] = useState("");

  const add = () => {
    if (!custom) return;

    setItems(prev => [...prev, {
      label: custom,
      qty: 1
    }]);

    setCustom("");
  };

  return (
    <div className="space-y-2">
      <input
        type="text"
        placeholder="Custom Item (Example: 20L Oil)"
        value={custom}
        onChange={(e) => setCustom(e.target.value)}
        className="border rounded-lg px-3 py-2 w-full"
      />
      <button
        onClick={add}
        className="w-full py-2 rounded-lg text-white"
        style={{ background: "var(--color-primary)" }}
      >
        Add Custom
      </button>
    </div>
  );
}