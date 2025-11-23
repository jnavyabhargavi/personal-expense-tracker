import React from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";

export default function Settings() {

  // Export Excel from MongoDB
  const exportToExcel = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/transactions"); // fetch from backend
      const data = await response.json();

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

      const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      const fileData = new Blob([excelBuffer], { type: "application/octet-stream" });
      saveAs(fileData, "transactions.xlsx");
    } catch (err) {
      console.error("Error exporting Excel:", err);
    }
  };

  // Export PDF from MongoDB
  const exportToPDF = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/transactions"); // fetch from backend
      const data = await response.json();

      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.text("Financial Report - Dec 2024", 20, 20);

      doc.setFontSize(12);
      let y = 40;
      data.forEach((t: any) => {
        doc.text(`${t.date} - ${t.category} - ₹${t.amount}`, 20, y);
        y += 10;
      });

      doc.save("financial_report.pdf");
    } catch (err) {
      console.error("Error exporting PDF:", err);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Settings</h2>

      <div className="bg-white shadow-md rounded-xl p-6 border mb-8">
        <h3 className="text-xl font-semibold mb-4">Export Data</h3>

        <div className="space-y-3">
          <button
            onClick={exportToExcel}
            className="w-full py-3 px-4 border rounded-lg shadow-sm hover:bg-gray-50"
          >
            Export Transactions to Excel
          </button>

          <button
            onClick={exportToPDF}
            className="w-full py-3 px-4 border rounded-lg shadow-sm hover:bg-gray-50"
          >
            Export Financial Report to PDF
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">Dec 2024</p>
    </div>
  );
}
