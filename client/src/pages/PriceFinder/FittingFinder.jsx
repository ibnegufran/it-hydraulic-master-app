import { useState } from "react";
import Select from "./Select";
import ResultCard from "./ResultCard";
import { fittings } from "../../data/data";

function FittingFinder() {
  const [type, setType] = useState("bsp");
  const [subType, setSubType] = useState("r2");
  const [category, setCategory] = useState("st");
  const [size, setSize] = useState("");

  const unique = fittings.uniqueHydraulic[type];
  const sajju = fittings.sajjuFitting[type];

  /* -----------------------
     WHICH CONTROLS TO SHOW
  ------------------------*/
  const hasSubType = ["bsp", "metric", "jic", "orfs", "caps"].includes(type);
  const hasCategory = ["bsp", "metric", "jic", "orfs", "flange_4sp"].includes(type);

  /* -----------------------
     SUBTYPE OPTIONS
  ------------------------*/
  const applyUniqueRule = (price, category) => {
  if (price == null) return null;
  return category === "st" ? price * 2 : price;
};

  const subTypeOptions = (() => {
    if (type === "caps") {
      return [
        { value: "r2", label: "R2" },
        { value: "4sp", label: "4SP" },
        { value: "non_skive", label: "Non Skive" },
      ];
    }
    return [
      { value: "r2", label: "R2" },
      { value: "4sp", label: "4SP" },
    ];
  })();

  /* -----------------------
     CATEGORY OPTIONS
  ------------------------*/
  const categoryOptions = (() => {
    if (!hasCategory) return [];
    if (type === "flange_4sp") {
      return [
        { value: "st", label: "Straight (ST)" },
        { value: "bend", label: "Bend" },
      ];
    }
    return [
      { value: "st", label: "Straight (ST)" },
      { value: "bend", label: "Bend" },
      { value: "male", label: "Male" },
    ];
  })();

  /* -----------------------
     SIZE LIST (KEY PART)
  ------------------------*/
  const sizes = (() => {
    if (!unique) return [];

    // BSP / METRIC / JIC / ORFS
    if (["bsp", "metric", "jic", "orfs"].includes(type)) {
      return Object.keys(unique?.[subType]?.[category] || {});
    }

    // CAPS
    if (type === "caps") {
      return Object.keys(unique?.[subType] || {});
    }

    // FLANGE 4SP
    if (type === "flange_4sp") {
      return Object.keys(unique?.[category] || {});
    }

    // JOINTER
    if (type === "jointer") {
      return Object.keys(unique || {});
    }

    return [];
  })();

  /* -----------------------
     PRICE LOOKUP
  ------------------------*/
  const uniquePrice = (() => {
    if (!size) return null;

    if (["bsp", "metric", "jic", "orfs"].includes(type)) {
      return unique?.[subType]?.[category]?.[size] ?? null;
    }

    if (type === "caps") {
      return unique?.[subType]?.[size] ?? null;
    }

    if (type === "flange_4sp") {
      return unique?.[category]?.[size] ?? null;
    }

    if (type === "jointer") {
      return unique?.[size] ?? null;
    }

    return null;
  })();

  const sajjuPrice = (() => {
  if (!size || !sajju) return null;

  // BSP / METRIC / JIC / ORFS
  if (["bsp", "metric", "jic", "orfs"].includes(type)) {
    // r2 = direct category
    if (subType === "r2") {
      return sajju?.[category]?.[size] ?? null;
    }
    // 4sp = nested
    if (subType === "4sp") {
      return sajju?.["4sp"]?.[category]?.[size] ?? null;
    }
  }

  // CAPS
  if (type === "caps") {
    return sajju?.[subType]?.[size] ?? null;
  }

  // FLANGE
  if (type === "flange_4sp") {
    return sajju?.[category]?.[size] ?? null;
  }

  // JOINTER
  if (type === "jointer") {
    return sajju?.[size] ?? null;
  }

  return null;
})();


  /* -----------------------
     UI
  ------------------------*/
  return (
    <div className="mt-6 space-y-4">
      {/* TYPE */}
      <Select
        label="Type"
        value={type}
        onChange={(val) => {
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
          { value: "flange_4sp", label: "Flange 4SP" },
          { value: "caps", label: "Caps" },
          { value: "jointer", label: "Jointer" },
        ]}
      />

      {/* SUBTYPE */}
      {hasSubType && (
        <Select
          label="Subtype"
          value={subType}
          onChange={(val) => {
            setSubType(val);
            setSize("");
          }}
          options={subTypeOptions}
        />
      )}

      {/* CATEGORY */}
      {hasCategory && (
        <Select
          label="Category"
          value={category}
          onChange={(val) => {
            setCategory(val);
            setSize("");
          }}
          options={categoryOptions}
        />
      )}

      {/* SIZE */}
      <Select
        label="Size"
        value={size}
        onChange={setSize}
        options={sizes.map((s) => ({
          value: s,
          label: s.replace(/[_*]/g, " ").replace(/\//g, " / "),
        }))}
        disabled={!sizes.length}
      />

      {/* RESULT */}
      {size && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          <ResultCard
  title="Unique Hydraulic"
  price={applyUniqueRule(uniquePrice, category)}
  source="UHSC March 2024"
/>
          <ResultCard title="Sajju" price={sajjuPrice} />
        </div>
      )}
    </div>
  );
}

export default FittingFinder;
