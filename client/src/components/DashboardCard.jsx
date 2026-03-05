function DashboardCard({ icon, title, desc, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl p-6 transition-all duration-200 shadow-sm hover:shadow-lg"
      style={{
        backgroundColor: "white",
        border: "1px solid #e5e7eb",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
       
        e.currentTarget.style.borderColor =
          "var(--color-primary)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        
        e.currentTarget.style.borderColor = "#e5e7eb";
      }}
    >
      {/* Icon */}
      <div
        className="text-3xl mb-4"
        style={{ color: "var(--color-primary)" }}
      >
        {icon}
      </div>

      {/* Title */}
      <h3
        className="text-lg font-semibold mb-1"
        style={{ color: "var(--color-secondary)" }}
      >
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600">
        {desc}
      </p>
    </div>
  );
}

export default DashboardCard;
