"use client";

import { jsPDF } from "jspdf";

type Props = {
  title: string;
  summary: string;
};

export default function ExportPDFButton({
  title,
  summary,
}: Props) {
  function exportPDF() {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("AI Tube", 20, 20);

    doc.setFontSize(14);
    doc.text(`Video: ${title}`, 20, 35);

    const lines = doc.splitTextToSize(summary, 170);

    doc.setFontSize(12);
    doc.text(lines, 20, 50);

    doc.save(`${title}.pdf`);
  }

  return (
    <button
      onClick={exportPDF}
      className="mt-4 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg font-semibold"
    >
      📄 Export Summary as PDF
    </button>
  );
}