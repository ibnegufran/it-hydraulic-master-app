import { useState, useMemo } from "react";
// import Select from "../../PriceFinder/Select";
import { fittings } from "../../data/data";
import { MdAddShoppingCart } from "react-icons/md";
import Select from "../PriceFinder/Select";

export default function FittingSelector({ setOrders }) {

  const [type, setType] = useState("bsp");
  const [subType, setSubType] = useState("r2");
  const [category, setCategory] = useState("st");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);

  const uniqueRoot = fittings.uniqueHydraulic[type];

  const showSubType = ["bsp","metric","jic","orfs","caps"].includes(type);
  const showCategory = !["caps","jointer"].includes(type);

  // SIZE LIST
  const sizes = useMemo(() => {
    if (!uniqueRoot) return [];

    if (["bsp","metric","jic","orfs"].includes(type))
      return Object.keys(uniqueRoot?.[subType]?.[category] || {});

    if (type === "caps")
      return Object.keys(uniqueRoot?.[subType] || {});

    if (type === "jointer")
      return Object.keys(uniqueRoot || {});

    return [];
  }, [type, subType, category]);

  // PRICE
  const price = useMemo(() => {
    if (!size) return null;

    if (["bsp","metric","jic","orfs"].includes(type))
      return uniqueRoot?.[subType]?.[category]?.[size] ?? null;

    if (type === "caps")
      return uniqueRoot?.[subType]?.[size] ?? null;

    if (type === "jointer")
      return uniqueRoot?.[size] ?? null;

    return null;
  }, [type, subType, category, size]);


  // ADD ORDER
  const addOrder = () => {
    if (!size || !qty) return;

    setOrders(prev => [
      ...prev,
      {
        label: `${size} — ${type.toUpperCase()}`,
        type,
        subType,
        category,
        size,
        qty,
        price
      }
    ]);

    setQty(1);
    setSize("");
  };


  return (
    <div className="p-4 border rounded-xl shadow-sm bg-white space-y-3">

      <h3 className="font-semibold text-lg">
        Add Fitting Manually
      </h3>

      <Select
        label="Type"
        value={type}
        onChange={val => {
          setType(val);
          setSubType("r2");
          setCategory("st");
          setSize("");
        }}
        options={[
          { value: "bsp", label: "BSP" },
          { value: "metric", label: "Metric" },
          { value: "jic", label: "JIC" },
          { value: "orfs", label: "ORFS" },
          { value: "caps", label: "Caps" },
          { value: "jointer", label: "Jointer" },
        ]}
      />

      {showSubType && (
        <Select
          label="Subtype"
          value={subType}
          onChange={setSubType}
          options={[
            { value: "r2", label: "R2" },
            { value: "4sp", label: "4SP" },
            ...(type==="caps" ? [{value:"non_skive",label:"Non-Skive"}] : [])
          ]}
        />
      )}

      {showCategory && (
        <Select
          label="Category"
          value={category}
          onChange={setCategory}
          options={[
            { value: "st", label: "Straight" },
            { value: "bend", label: "Bend" },
            { value: "male", label: "Male" },
          ]}
        />
      )}

      <Select
        label="Size"
        value={size}
        onChange={setSize}
        options={sizes.map(s=>({value:s,label:s}))}
      />

      {/* QTY */}
      <input
        type="number"
        value={qty}
        min={1}
        className="border rounded-lg px-3 py-2 w-full"
        onChange={e=>setQty(Number(e.target.value))}
      />


      <button
        onClick={addOrder}
        className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2"
      >
        <MdAddShoppingCart size={22}/>
        Add Fitting
      </button>

    </div>
  );
}
