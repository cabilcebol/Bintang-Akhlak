import { jsPDF } from "jspdf";
import { NarrativeReportResult } from "../types";

export function exportReportToPdf(report: NarrativeReportResult) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = 20;

  // Header Banner / School Info (#5F7464)
  doc.setFillColor(95, 116, 100);
  doc.rect(margin, cursorY, contentWidth, 24, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text(report.schoolName.toUpperCase(), pageWidth / 2, cursorY + 8, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "LEMBAR LAPORAN PERKEMBANGAN KARAKTER ISLAMI (BINTANG AKHLAK)",
    pageWidth / 2,
    cursorY + 14,
    { align: "center" }
  );
  doc.setFontSize(8);
  doc.text(
    `Tahun Ajaran: ${report.semester}`,
    pageWidth / 2,
    cursorY + 19,
    { align: "center" }
  );

  cursorY += 29;

  // Student Info Card Box (#FAF9F0 background, #E2E0D5 border)
  doc.setFillColor(250, 249, 240);
  doc.setDrawColor(226, 224, 213);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, cursorY, contentWidth, 26, 3, 3, "FD");

  doc.setTextColor(44, 54, 46);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);

  // Left Column
  doc.text("Nama Siswa/i", margin + 4, cursorY + 7);
  doc.text(":", margin + 30, cursorY + 7);
  doc.setFont("helvetica", "bold");
  doc.text(report.studentName, margin + 33, cursorY + 7);

  doc.setFont("helvetica", "normal");
  doc.text("Kelas / Rombel", margin + 4, cursorY + 14);
  doc.text(":", margin + 30, cursorY + 14);
  doc.text(report.grade, margin + 33, cursorY + 14);

  doc.text("Dimensi Utama", margin + 4, cursorY + 21);
  doc.text(":", margin + 30, cursorY + 21);
  doc.text(report.dimension, margin + 33, cursorY + 21);

  // Right Column (Bintang Akhlak Badge)
  const rightColX = margin + contentWidth - 55;
  doc.setFont("helvetica", "bold");
  doc.text("Penilaian Bintang Akhlak:", rightColX, cursorY + 7);

  const starString = "★ ".repeat(report.bintangScore) + "☆ ".repeat(5 - report.bintangScore);
  doc.setTextColor(217, 138, 43); // Amber gold
  doc.setFontSize(12);
  doc.text(starString, rightColX, cursorY + 14);

  doc.setFontSize(8);
  doc.setTextColor(95, 116, 100);
  doc.text(`Predikat: ${report.predikatKarakter}`, rightColX, cursorY + 20);

  cursorY += 33;

  // Title: Catatan Narasi Wali Kelas
  doc.setTextColor(95, 116, 100);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("I. Catatan Narasi Wali Kelas & Perkembangan Karakter", margin, cursorY);
  cursorY += 3;

  doc.setDrawColor(95, 116, 100);
  doc.setLineWidth(0.5);
  doc.line(margin, cursorY, margin + contentWidth, cursorY);
  cursorY += 6;

  // Bismillah text centered
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.setTextColor(138, 148, 140);
  doc.text("Bismillaahirrahmaanirrahiim", pageWidth / 2, cursorY, {
    align: "center",
  });
  cursorY += 6;

  // Paragraph 1 (Apresiasi Capaian)
  doc.setTextColor(44, 54, 46);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Apresiasi & Capaian Karakter Teramati:", margin, cursorY);
  cursorY += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const p1Lines = doc.splitTextToSize(report.paragraph1, contentWidth);
  doc.text(p1Lines, margin, cursorY, { align: "justify", maxWidth: contentWidth });
  cursorY += p1Lines.length * 4.8 + 5;

  // Paragraph 2 (Area Pembinaan & Doa)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Area Pembinaan, Harapan & Doa Kasih Sayang:", margin, cursorY);
  cursorY += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const p2Lines = doc.splitTextToSize(report.paragraph2, contentWidth);
  doc.text(p2Lines, margin, cursorY, { align: "justify", maxWidth: contentWidth });
  cursorY += p2Lines.length * 4.8 + 6;

  // Section II: Rekomendasi Sinergi Rumah
  if (cursorY < 230) {
    doc.setTextColor(95, 116, 100);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("II. Rekomendasi Sinergi Pembiasaan di Rumah", margin, cursorY);
    cursorY += 3;

    doc.setDrawColor(226, 224, 213);
    doc.setLineWidth(0.4);
    doc.line(margin, cursorY, margin + contentWidth, cursorY);
    cursorY += 5;

    doc.setTextColor(51, 65, 85);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    const recLines = doc.splitTextToSize(
      report.rekomendasiWaliMurid || "Melanjutkan pembiasaan sholat tepat waktu dan muraja'ah bersama keluarga.",
      contentWidth
    );
    doc.text(recLines, margin, cursorY, { maxWidth: contentWidth });
    cursorY += recLines.length * 4.5 + 8;
  }

  // Signature Block
  cursorY = Math.max(cursorY, 240);

  doc.setTextColor(51, 65, 85);
  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");

  const today = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Left: Orang Tua/Wali
  doc.text("Mengetahui,", margin + 5, cursorY);
  doc.text("Orang Tua / Wali Siswa,", margin + 5, cursorY + 4);
  doc.text("( .............................................. )", margin + 5, cursorY + 22);

  // Right: Wali Kelas
  const rightSignX = margin + contentWidth - 55;
  doc.text(`Dicetak pada: ${today}`, rightSignX, cursorY);
  doc.text("Wali Kelas / Guru Pengampu,", rightSignX, cursorY + 4);
  doc.setFont("helvetica", "bold");
  doc.text(report.teacherName, rightSignX, cursorY + 22);

  // Download trigger
  const fileName = `Rapor_Bintang_Akhlak_${report.studentName.replace(/\s+/g, "_")}.pdf`;
  doc.save(fileName);
}
