function ResultCard({ title, price }) {
  return (
    <div className="rounded-lg border p-4 text-center">
      <p className="text-sm text-gray-500">{title}</p>
      {price !== null ? (
        <p className="text-xl font-bold text-green-600">
          ₹ {price}
        </p>
      ) : (
        <p className="text-red-500 text-sm">
          Not available
        </p>
      )}
    </div>
  );
}
export default ResultCard;