import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ===============================
   DESCRIPTION BUILDER
================================ */
function buildDescription(item) {
  let desc = "";

  if (item.size) desc += item.size;

  if (item.type === "caps") {
    desc = `${item.size} ${item.subType?.toUpperCase()} CAP`;
    return desc;
  }

  if (item.type === "jointer") {
    return `${item.size} JOINTER`;
  }

  if (item.subType) {
    desc += " " + item.subType.toUpperCase();
  }

  if (item.category) {
    desc += " " + item.category.toUpperCase();
  }

  return desc.trim();
}

/* ===============================
   GENERATE ORDER PDF
================================ */
export function generateOrderPDF(orderList, companyType) {
  const doc = new jsPDF();
  const today = new Date().toLocaleDateString();

  /* ---------- HEADER ---------- */
  doc.setFontSize(18);
  doc.text("I.T HYDRAULIC", 14, 20);

  doc.setFontSize(11);
  doc.text(`Date: ${today}`, 14, 28);

  doc.setFontSize(12);
  doc.text(
    `Order For: ${companyType.toUpperCase()}`,
    14,
    34
  );

  /* ---------- TABLE ---------- */
  const tableData = [];

  orderList.forEach(item => {
    let qty = Number(item.qty || 0);
    if (!qty) return;

    let unit = "pcs";

    // Sajju logic
    if (companyType === "sajju") {
      unit = item.category === "st" ? "set" : "pcs";
    }

    // Unique me sab pcs
    if (companyType === "unique") {
      unit = "pcs";
    }

    tableData.push([
      buildDescription(item),
      `${qty} ${unit}`
    ]);
  });

  autoTable(doc, {
    startY: 40,
    head: [["Fitting Description", "Quantity"]],
    body: tableData,
    theme: "grid",
    styles: {
      fontSize: 10
    },
    headStyles: {
      fillColor: [248, 177, 1], // yellow theme
      textColor: 0
    }
  });

  /* ---------- SAVE ---------- */
  const cleanDate = today.replace(/\//g, "-");

  doc.save(`Order_${companyType}_${cleanDate}.pdf`);
}