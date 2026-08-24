import React from "react";
import { NarrativeReportResult } from "../types";
import { X, Printer, Download, Star } from "lucide-react";
import { exportReportToPdf } from "../utils/pdfExport";

interface PrintPreviewModalProps {
  report: NarrativeReportResult;
  onClose: () => void;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({
  report,
  onClose,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    exportReportToPdf(report);
  };

  const todayFormatted = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      id="print-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div
        id="print-modal-container"
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[92vh] flex flex-col"
      >
        {/* Modal Toolbar (hidden when printing) */}
        <div
          id="print-modal-toolbar"
          className="print:hidden flex items-center justify-between px-6 py-4 border-b border-[#E2E0D5] bg-[#FAF9F0]"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#5F7464] text-white flex items-center justify-center font-bold text-sm">
              ★
            </div>
            <div>
              <h3 className="font-serif-natural font-bold text-[#2C362E] text-base">
                Pratinjau Lembar Rapor Bintang Akhlak
              </h3>
              <p className="text-xs text-[#8A948C]">
                Format resmi cetak laporan karakter SDIT (Siap Cetak / Simpan PDF)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              id="btn-download-pdf-modal"
              onClick={handleDownloadPdf}
              className="btn-natural-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold transition"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor PDF</span>
            </button>
            <button
              id="btn-print-dialog"
              onClick={handlePrint}
              className="btn-natural-primary inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold shadow-md shadow-[#5F7464]/20 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Sekarang</span>
            </button>
            <button
              id="btn-close-modal"
              onClick={onClose}
              className="p-2 text-[#8A948C] hover:text-[#3E4A3F] rounded-full hover:bg-[#E9EDEA] transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Sheet View */}
        <div
          id="printable-content"
          className="overflow-y-auto p-8 md:p-12 bg-white text-[#3E4A3F] flex-1 font-sans text-sm"
        >
          {/* School Header */}
          <div className="border-b-2 border-[#5F7464] pb-4 mb-6 text-center relative">
            <div className="inline-block px-3.5 py-0.5 mb-1.5 text-[10px] font-bold tracking-wider text-[#4A5A4D] uppercase bg-[#E9EDEA] rounded-full border border-[#D5DDD7]">
              Jaringan Sekolah Islam Terpadu (JSIT)
            </div>
            <h1 className="font-serif-natural text-xl md:text-2xl font-bold tracking-tight text-[#2C362E] uppercase">
              {report.schoolName}
            </h1>
            <p className="text-xs font-bold text-[#5F7464] mt-1 tracking-wide">
              LEMBAR LAPORAN PERKEMBANGAN KARAKTER ISLAMI (&quot;BINTANG AKHLAK&quot;)
            </p>
            <p className="text-xs text-[#8A948C] mt-0.5">
              Tahun Ajaran: {report.semester}
            </p>
          </div>

          {/* Student Biodata & Rating Card */}
          <div className="bg-[#FAF9F0] border border-[#E2E0D5] rounded-2xl p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs md:text-sm">
              <div>
                <span className="text-[#8A948C] font-normal">Nama Siswa/i: </span>
                <span className="font-bold text-[#2C362E]">{report.studentName}</span>
              </div>
              <div>
                <span className="text-[#8A948C] font-normal">Kelas / Rombel: </span>
                <span className="font-medium text-[#2C362E]">{report.grade}</span>
              </div>
              <div>
                <span className="text-[#8A948C] font-normal">Jenis Kelamin: </span>
                <span className="text-[#3E4A3F]">{report.gender}</span>
              </div>
              <div>
                <span className="text-[#8A948C] font-normal">Fokus Dimensi: </span>
                <span className="text-[#5F7464] font-semibold">{report.dimension}</span>
              </div>
            </div>

            {/* Bintang Badge */}
            <div className="bg-white border border-[#E2E0D5] rounded-xl p-3 shadow-xs flex flex-col items-center md:items-end">
              <span className="text-[10px] font-bold text-[#8A948C] uppercase tracking-wider">
                Bintang Akhlak
              </span>
              <div className="flex items-center gap-1 my-1 text-[#D98A2B]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < report.bintangScore
                        ? "fill-[#D98A2B] text-[#D98A2B]"
                        : "text-[#D5DDD7]"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-[#5F7464]">
                Predikat: {report.predikatKarakter}
              </span>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="space-y-5">
            <div className="text-center italic text-xs text-[#8A948C] mb-2 font-serif-natural">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              <br />
              <span className="text-[11px]">Bismillaahirrahmaanirrahiim</span>
            </div>

            {/* Paragraph 1 */}
            <div className="bg-[#FAF9F0]/60 p-5 rounded-2xl border border-[#E2E0D5]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F7464] mb-2 flex items-center gap-1.5 font-sans">
                <span className="w-2 h-2 rounded-full bg-[#5F7464]"></span>
                I. Apresiasi &amp; Capaian Karakter yang Teramati
              </h4>
              <p className="font-serif-natural text-[#2C362E] leading-relaxed text-justify whitespace-pre-line text-sm">
                {report.paragraph1}
              </p>
            </div>

            {/* Paragraph 2 */}
            <div className="bg-[#FAF9F0]/60 p-5 rounded-2xl border border-[#E2E0D5]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C5B3E] mb-2 flex items-center gap-1.5 font-sans">
                <span className="w-2 h-2 rounded-full bg-[#8C5B3E]"></span>
                II. Area Pembinaan, Harapan &amp; Doa Kasih Sayang
              </h4>
              <p className="font-serif-natural text-[#2C362E] leading-relaxed text-justify whitespace-pre-line text-sm">
                {report.paragraph2}
              </p>
            </div>

            {/* Rekomendasi Sinergi */}
            {report.rekomendasiWaliMurid && (
              <div className="p-4 bg-[#FAF9F0] rounded-2xl border border-[#E2E0D5] text-xs">
                <h4 className="font-bold text-[#4A5A4D] mb-1">
                  Sinergi Pembiasaan di Rumah:
                </h4>
                <p className="text-[#3E4A3F] leading-normal">
                  {report.rekomendasiWaliMurid}
                </p>
              </div>
            )}
          </div>

          {/* Signatures */}
          <div className="mt-12 pt-6 border-t border-[#E2E0D5] grid grid-cols-2 gap-8 text-xs text-[#3E4A3F]">
            <div className="text-center">
              <p className="text-[#8A948C]">Mengetahui,</p>
              <p className="font-medium text-[#2C362E]">Orang Tua / Wali Siswa</p>
              <div className="h-16"></div>
              <p className="border-t border-dashed border-[#8A948C] inline-block px-12 pt-1 text-[#8A948C]">
                ( .................................................... )
              </p>
            </div>

            <div className="text-center">
              <p className="text-[#8A948C]">Dicetak pada: {todayFormatted}</p>
              <p className="font-medium text-[#2C362E]">Wali Kelas / Guru Pengampu</p>
              <div className="h-16"></div>
              <p className="font-bold text-[#5F7464] border-t border-[#E2E0D5] inline-block px-8 pt-1 font-serif-natural">
                {report.teacherName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
