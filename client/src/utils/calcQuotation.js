import { fittings } from "../data/data";

/* =====================================
   RAW UNIQUE PRICE (NO DOUBLE HERE)
===================================== */
function getRawUnique(item) {
  const { type, subType, category, size, manualPrice } = item;

  let price = null;

  // Normal fittings (bsp, metric, jic, orfs)
  if (category) {
    price =
      fittings.uniqueHydraulic?.[type]?.[subType]?.[category]?.[size] ??
      null;
  }

  // Caps
  else if (type === "caps") {
    price =
      fittings.uniqueHydraulic?.caps?.[subType]?.[size] ??
      null;
  }

  // Jointer
  else if (type === "jointer") {
    price =
      fittings.uniqueHydraulic?.jointer?.[size] ??
      null;
  }

  // Adapter
  else if (type === "adapter") {
    price =
      fittings.uniqueHydraulic?.adapter?.[size] ??
      null;
  }

  // Manual override
  if (manualPrice) {
    price = manualPrice;
  }

  return price;
}

/* =====================================
   RAW SAJJU PRICE
===================================== */
function getRawSajju(item) {
  const { type, category, size } = item;

  let price = null;

  // Normal fittings
  if (category) {
    price =
      fittings.sajjuFitting?.[type]?.[category]?.[size] ??
      null;
  }

  // Jointer
  else if (type === "jointer") {
    price =
      fittings.sajjuFitting?.jointer?.[size] ??
      null;
  }

  // Caps
  else if (type === "caps") {
    price =
      fittings.sajjuFitting?.cap?.[size] ??
      null;
  }

  return price;
}

/* =====================================
   FINAL RESOLVE WITH RULES
===================================== */
export function resolvePrices(item) {

  const rawUnique = getRawUnique(item);
  const rawSajju = getRawSajju(item);

  let finalUnique = rawUnique;
  let finalSajju = rawSajju;

  let usedFallbackForSajju = false;
  let usedFallbackForUnique = false;

  // Sajju fallback to Unique
  if (!rawSajju && rawUnique) {
    finalSajju = rawUnique;
    usedFallbackForSajju = true;
  }

  // Unique fallback to Sajju
  if (!rawUnique && rawSajju) {
    finalUnique = rawSajju;
    usedFallbackForUnique = true;
  }

  /* ===============================
     DOUBLE RULE (STRICT)
     Only real Unique ST
  =============================== */

  const shouldDouble =
    item.category === "st" &&
    rawUnique &&
    !usedFallbackForUnique &&
    item.type !== "jointer";

  if (shouldDouble) {
    finalUnique = rawUnique * 2;
  }

  return {
    unique: finalUnique,
    sajju: finalSajju,
    usedFallbackForSajju,
    usedFallbackForUnique
  };
}

/* =====================================
   TOTAL CALCULATION
===================================== */
export function calcTotals(orderList) {

  let uniqueTotal = 0;
  let sajjuTotal = 0;

  orderList.forEach(item => {

    const qty = Number(item.qty || 0);
    const { unique, sajju } = resolvePrices(item);

    if (unique) uniqueTotal += unique * qty;
    if (sajju) sajjuTotal += sajju * qty;

  });

  return {
    unique: {
      subtotal: uniqueTotal,
      gst: uniqueTotal * 0.18,
      total: uniqueTotal * 1.18
    },
    sajju: {
      total: sajjuTotal
    }
  };
}