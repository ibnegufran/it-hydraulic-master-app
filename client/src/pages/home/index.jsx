import { useNavigate } from "react-router-dom";
import DashboardCard from "../../components/DashboardCard";
import QuickReminderButton from "../../components/QuickReminderButton";

function Home() {
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen max-screen bg-gray-50"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-300 mx-auto px-4 py-6">

        {/* HEADER */}
        <div className="mb-6">
          <h2 
            className="text-3xl font-bold tracking-wide"
            style={{ color: "var(--color-secondary)" }}
          >
            I.T HYDRAULIC
          </h2>

          <p className="text-sm mt-1 text-gray-600">
            Fast tools for hydraulic shop daily work
          </p>
        </div>

        {/* DASHBOARD TITLE */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">
            Dashboard
          </h3>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <DashboardCard
            icon="🛍"
            title="Create Order"
            desc="Add fittings to order list"
            onClick={() => navigate("/orders")}
          />

          <DashboardCard
            icon="🔍"
            title="Price Finder"
            desc="Find fitting & hose rate fast"
            onClick={() => navigate("/prices")}
          />

          <DashboardCard
            icon="⚖️"
            title="Compare Prices"
            desc="Unique vs Sajju"
            onClick={() => navigate("/compare")}
          />

          <DashboardCard
            icon="🧾"
            title="Create Quotation"
            desc="Customer quotation PDF"
            onClick={() => navigate("/quotation")}
          />

          <DashboardCard
            icon="📄"
            title="Invoice" 
            desc="Generate tax invoice"
            onClick={() => navigate("/invoice")}
          />

          <DashboardCard
            icon="⏰"
            title="Reminders"
            desc="Order follow-up list"
            onClick={() => navigate("/reminder")}
          />
        </div>
      </div>
      <QuickReminderButton />
    </div>
  );
}

export default Home;
