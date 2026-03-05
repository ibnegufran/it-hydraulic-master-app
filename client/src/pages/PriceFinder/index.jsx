import { useState } from "react";

import SelectCard from "./SelectCard";
import FittingFinder from "./FittingFinder";
import HoseFinder from "./HoseFinder";

function PriceFinder() {
  // first step: what user wants
  const [mode, setMode] = useState(""); // "fitting" | "hose"

  return (
    <div className="p-4 max-w-md mx-auto min-h-[80vh]">
      {/* Page title */}
      <h2 className="text-xl font-bold mb-4 text-center">
        Price Finder
      </h2>

      {/* STEP 1: Choose Hose or Fitting */}
      {!mode && (
        <div className="grid grid-cols-2 gap-4">
          <SelectCard
            title="Hose"
            icon="../public/images/hose.jpg"
            onClick={() => setMode("hose")}
          />
          <SelectCard
            title="Fitting"
            icon="../public/images/fitting.jpg"
            onClick={() => setMode("fitting")}
          />
        </div>
      )}

      {/* STEP 2: Show selected module */}
      {mode === "fitting" && <FittingFinder />}
      {mode === "hose" && <HoseFinder />}

      {/* Back button */}
      {mode && (
        <button
          className="mt-6 w-full text-sm text-gray-500"
          onClick={() => setMode("")}
        >
          ← Back
        </button>
      )}
    </div>
  );
}

export default PriceFinder;
