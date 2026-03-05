function OrderItemsList({ items, setItems }) {

  const remove = (i)=> setItems(items.filter((_,x)=>x!==i));

  return (
    <div className="mt-4">

      <p className="font-semibold mb-2">
        Order Summary
      </p>

      {items.map((it,i)=>(
        <div key={i} className="p-3 border rounded mb-2">
          {it.name}
          <span className="ml-2 text-sm text-gray-600">
            ({it.qty})
          </span>

          <button
            className="float-right text-red-500"
            onClick={()=>remove(i)}
          >
            ❌
          </button>
        </div>
      ))}

    </div>
  );
}

export default OrderItemsList;
