function SelectCard({ title, icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl border p-6 text-center"
      style={{ borderColor: "var(--color-secondary)" }}
    >
      <div className="text-4xl mb-2">
        <img src={icon} alt="" className="h-32 w-auto mx-auto"/>
      </div>
      <p className="font-semibold">{title}</p>
    </div>
  );
}
export default SelectCard;
