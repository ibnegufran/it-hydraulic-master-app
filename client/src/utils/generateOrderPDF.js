import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateOrderPDF(orderList, companyType) {
  const doc = new jsPDF();

  const today = new Date().toLocaleDateString();

  // HEADER
  doc.setFontSize(18);
  doc.text("I.T HYDRAULIC", 14, 20);

  doc.setFontSize(11);
  doc.text(`Date: ${today}`, 14, 28);
//   doc.text(`Company: ${companyType.toUpperCase()}`, 14, 34);

  // TABLE DATA
  const tableData = [];

  orderList.forEach(item => {

    const qty = Number(item.qty || 0);
    if (!qty) return;

    let unit = "pcs";

    // Sajju mode rule
    if (companyType === "sajju") {
      if (item.category === "st") {
        unit = "set";
      } else {
        unit = "pcs";
      }
    }

    tableData.push([
      item.label,
      `${qty} ${unit}`
    ]);
  });

  autoTable(doc, {
    startY: 40,
    head: [["Fitting", "Quantity"]],
    body: tableData,
    theme: "grid"
  });

  doc.save(`Order_${companyType}_${today}.pdf`);
  
}