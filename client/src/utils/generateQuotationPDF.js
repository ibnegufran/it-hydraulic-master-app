import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { resolvePrices, calcTotals } from "./calcQuotation";

export function generateQuotationPDF(orders, companyType) {
  const doc = new jsPDF();
  const today = new Date().toLocaleDateString();

  // HEADER
  doc.setFontSize(18);
  doc.text("I.T HYDRAULIC", 14, 20);

  doc.setFontSize(11);
  doc.text(`Date: ${today}`, 14, 28);
  doc.text(`Quotation For: ${companyType.toUpperCase()}`, 14, 34);

  // TABLE
  const tableRows = [];

  orders.forEach(item => {
    const qty = Number(item.qty || 0);
    if (!qty) return;

    const { unique, sajju } = resolvePrices(item);

    const rate = companyType === "unique" ? unique : sajju;
    if (!rate) return;

    const total = rate * qty;

    tableRows.push([
      item.label,
      `₹${rate}`,
      qty,
      `₹${total.toFixed(2)}`
    ]);
  });

  autoTable(doc, {
    startY: 40,
    head: [["Item", "Rate", "Qty", "Total"]],
    body: tableRows,
    theme: "grid"
  });

  // TOTAL SECTION
  const totals = calcTotals(orders);

  let finalY = doc.lastAutoTable.finalY + 10;

  if (companyType === "unique") {
    doc.text(`Subtotal: ₹${totals.unique.subtotal.toFixed(2)}`, 14, finalY);
    doc.text(`GST 18%: ₹${totals.unique.gst.toFixed(2)}`, 14, finalY + 6);
    doc.setFontSize(13);
    doc.text(
      `Grand Total: ₹${totals.unique.total.toFixed(2)}`,
      14,
      finalY + 14
    );
  } else {
    doc.setFontSize(13);
    doc.text(
      `Total: ₹${totals.sajju.total.toFixed(2)}`,
      14,
      finalY
    );
  }

  doc.save(`Quotation_${companyType}_${today}.pdf`);
}