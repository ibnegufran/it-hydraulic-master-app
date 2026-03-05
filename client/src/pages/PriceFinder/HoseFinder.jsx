// import { hoses } from "../data/data";
import { useState } from "react";
import Select from "./Select";
import ResultCard from "./ResultCard";
import { hoses } from "../../data/data";



function HoseFinder() {
  const [type, setType] = useState("r1");
  const [surface, setSurface] = useState("wrap");
  const [size, setSize] = useState("");

  const sizes =
    hoses.uniqueHydraulic?.[type]?.[surface]
      ? Object.keys(hoses.uniqueHydraulic[type][surface])
      : [];

  const price =
    hoses.uniqueHydraulic?.[type]?.[surface]?.[size] ?? null;

  return (
    <div className="mt-6 space-y-4">
      <Select label="Hose Type" value={type} onChange={setType} options={[
        { value: "r1", label: "R1" },
        { value: "r2", label: "R2" },
      ]} />

      <Select label="Surface" value={surface} onChange={setSurface} options={[
        { value: "wrap", label: "Wrap" },
        { value: "smooth", label: "Smooth" },
      ]} />

      <Select
        label="Size"
        value={size}
        onChange={setSize}
        options={sizes.map(s => ({ value: s, label: s }))}
      />

      {size && (
        <ResultCard title="Price / meter" price={price} />
      )}
    </div>
  );
}
export default HoseFinder;