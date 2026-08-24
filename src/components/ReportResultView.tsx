import React, { useState } from "react";
import { NarrativeReportResult } from "../types";
import {
  Star,
  Copy,
  Check,
  Download,
  Printer,
  Sparkles,
  Save,
  MessageSquare,
  FileText,
  Edit3,
  Heart,
  RefreshCw,
} from "lucide-react";
import { exportReportToPdf } from "../utils/pdfExport";

interface ReportResultViewProps {
  report: NarrativeReportResult;
  onUpdateReport: (updated: Partial<NarrativeReportResult>) => void;
  onSaveToHistory: (report: NarrativeReportResult) => void;
  onRegenerate: () => void;
  onOpenPrintModal: () => void;
  isRegenerating: boolean;
}

export const ReportResultView: React.FC<ReportResultViewProps> = ({
  report,
  onUpdateReport,
  onSaveToHistory,
  onRegenerate,
  onOpenPrintModal,
  isRegenerating,
}) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isEditingP1, setIsEditingP1] = useState(false);
  const [isEditingP2, setIsEditingP2] = useState(false);

  const triggerCopyFeedback = (type: string) => {
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  // 1. Copy Full Narrative (Combined)
  const handleCopyFull = async () => {
    const text = `${report.paragraph1}\n\n${report.paragraph2}`;
    await navigator.clipboard.writeText(text);
    triggerCopyFeedback("full");
  };

  // 2. Copy Clean Text for e-Rapor / DAPODIK
  const handleCopyClean = async () => {
    const cleanText = `${report.studentName} (${report.grade}) - Bintang Akhlak: ${report.predikatKarakter}\n\n${report.paragraph1}\n\n${report.paragraph2}\n\nDoa: ${report.doaPenutup}`;
    await navigator.clipboard.writeText(cleanText);
    triggerCopyFeedback("clean");
  };

  // 3. Copy WhatsApp Format for Parents
  const handleCopyWhatsApp = async () => {
    const stars = "⭐️".repeat(report.bintangScore);
    const waText = `*LAPORAN PERKEMBANGAN BINTANG AKHLAK* 🌿
*${report.schoolName.toUpperCase()}*

_Assalamu'alaikum Warahmatullahi Wabarakatuh_

Yth. Ayah/Bunda dari *${report.studentName}* (${report.grade}),

Alhamdulillah, berikut catatan capaian & karakter ananda pada ${report.semester}:

*Penilaian Bintang Akhlak:* ${stars} (${report.predikatKarakter})
*Fokus Dimensi:* ${report.dimension}

🌟 *Apresiasi & Capaian Karakter:*
${report.paragraph1}

🌱 *Area Pembinaan & Harapan:*
${report.paragraph2}

🏡 *Saran Sinergi di Rumah:*
${report.rekomendasiWaliMurid}

🤲 *Doa Kasih Sayang:*
${report.doaPenutup}

_Jazakumullah khairan katsiran atas sinergi dan kebersamaan Ayah & Bunda._

Wassalamu'alaikum Warahmatullahi Wabarakatuh
*${report.teacherName}*`;

    await navigator.clipboard.writeText(waText);
    triggerCopyFeedback("wa");
  };

  const handleDownloadPdf = () => {
    exportReportToPdf(report);
  };

  const handleSave = () => {
    onSaveToHistory(report);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div
      id="report-result-card"
      className="card-natural p-6 sm:p-8 space-y-6 relative"
    >
      {/* Header Result Badge */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#E2E0D5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-[#E9EDEA] text-[#4A5A4D] border border-[#D5DDD7]">
              <Sparkles className="w-3.5 h-3.5 text-[#5F7464]" />
              Narasi Siap Pakai
            </span>
            <span className="text-xs text-[#8A948C] font-medium">
              {report.studentName} ({report.grade})
            </span>
          </div>
          <h3 className="font-serif-natural text-xl font-bold text-[#2C362E] mt-1.5">
            Pratinjau Narasi Rapor Karakter
          </h3>
        </div>

        {/* Rating Stars Badge */}
        <div className="flex items-center gap-2.5 bg-[#FAF9F0] px-3.5 py-1.5 rounded-full border border-[#E2E0D5]">
          <div className="flex items-center gap-0.5">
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
          <span className="text-xs font-bold text-[#4A5A4D] border-l border-[#E2E0D5] pl-2">
            {report.predikatKarakter}
          </span>
        </div>
      </div>

      {/* Summary Highlight Banner */}
      {report.headlineHighlight && (
        <div className="bg-[#5F7464]/5 rounded-2xl p-4 flex items-center gap-3 border border-[#5F7464]/10">
          <div className="w-2.5 h-2.5 bg-[#5F7464] rounded-full animate-pulse shrink-0"></div>
          <p className="text-xs font-medium text-[#4A5A4D]">
            <strong className="text-[#2C362E]">Intisari Capaian:</strong>{" "}
            {report.headlineHighlight}
          </p>
        </div>
      )}

      {/* Main 2-Paragraph Narrative Cards */}
      <div className="space-y-4 font-serif-natural">
        {/* Paragraph 1: Apresiasi */}
        <div className="relative group bg-[#FAF9F0]/60 p-5 sm:p-6 rounded-2xl border border-[#E2E0D5] hover:border-[#5F7464] transition">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] font-bold text-[#5F7464] uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <span className="w-2 h-2 rounded-full bg-[#5F7464]"></span>
              Paragraf 1: Apresiasi &amp; Capaian Karakter
            </span>
            <button
              id="btn-edit-p1"
              type="button"
              onClick={() => setIsEditingP1(!isEditingP1)}
              className="text-xs font-sans text-[#8A948C] hover:text-[#5F7464] inline-flex items-center gap-1 transition"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingP1 ? "Selesai Edit" : "Edit Teks"}</span>
            </button>
          </div>

          {isEditingP1 ? (
            <textarea
              id="textarea-p1"
              rows={4}
              value={report.paragraph1}
              onChange={(e) => onUpdateReport({ paragraph1: e.target.value })}
              className="input-natural w-full p-3 text-sm font-sans"
            />
          ) : (
            <p className="text-base text-[#2C362E] leading-relaxed text-justify whitespace-pre-line">
              {report.paragraph1}
            </p>
          )}
        </div>

        {/* Paragraph 2: Pembinaan & Doa */}
        <div className="relative group bg-[#FAF9F0]/60 p-5 sm:p-6 rounded-2xl border border-[#E2E0D5] hover:border-[#8C5B3E] transition">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] font-bold text-[#8C5B3E] uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <span className="w-2 h-2 rounded-full bg-[#8C5B3E]"></span>
              Paragraf 2: Area Pembinaan, Harapan &amp; Doa Kasih Sayang
            </span>
            <button
              id="btn-edit-p2"
              type="button"
              onClick={() => setIsEditingP2(!isEditingP2)}
              className="text-xs font-sans text-[#8A948C] hover:text-[#8C5B3E] inline-flex items-center gap-1 transition"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingP2 ? "Selesai Edit" : "Edit Teks"}</span>
            </button>
          </div>

          {isEditingP2 ? (
            <textarea
              id="textarea-p2"
              rows={4}
              value={report.paragraph2}
              onChange={(e) => onUpdateReport({ paragraph2: e.target.value })}
              className="input-natural w-full p-3 text-sm font-sans"
            />
          ) : (
            <p className="text-base text-[#2C362E] leading-relaxed text-justify whitespace-pre-line">
              {report.paragraph2}
            </p>
          )}
        </div>
      </div>

      {/* Extra Cards: Sinergi Rumah & Doa Penutup */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="bg-[#FAF9F0] p-4 rounded-2xl border border-[#E2E0D5] text-xs">
          <div className="font-bold text-[#4A5A4D] mb-1.5 flex items-center gap-1.5">
            <span>🏡 Sinergi Bersama Orang Tua:</span>
          </div>
          <p className="text-[#3E4A3F] leading-relaxed">
            {report.rekomendasiWaliMurid ||
              "Konsistensi pembiasaan sholat tepat waktu dan penguatan karakter positif di rumah."}
          </p>
        </div>

        <div className="bg-[#FAF9F0] p-4 rounded-2xl border border-[#E2E0D5] text-xs">
          <div className="font-bold text-[#8C5B3E] mb-1.5 flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-[#A86455] fill-[#A86455]" />
            <span>Doa Kasih Sayang:</span>
          </div>
          <p className="text-[#3E4A3F] leading-relaxed font-serif-natural italic">
            &quot;{report.doaPenutup}&quot;
          </p>
        </div>
      </div>

      {/* Primary Export & Action Toolbars */}
      <div className="border-t border-[#E2E0D5] pt-5 space-y-4">
        <div className="text-[11px] uppercase font-bold text-[#8A948C]">
          Opsi Salin &amp; Distribusi Narasi:
        </div>

        {/* Row 1: Copy Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Salin Narasi 2 Paragraf */}
          <button
            type="button"
            id="btn-copy-narrative"
            onClick={handleCopyFull}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition ${
              copiedType === "full"
                ? "bg-[#5F7464] text-white border-[#5F7464] shadow-xs"
                : "bg-white text-[#3E4A3F] border-[#E2E0D5] hover:bg-[#FAF9F0] hover:border-[#5F7464]"
            }`}
          >
            {copiedType === "full" ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Narasi Disalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#5F7464]" />
                <span>Salin Narasi Lengkap</span>
              </>
            )}
          </button>

          {/* Salin Teks Bersih e-Rapor */}
          <button
            type="button"
            id="btn-copy-clean"
            onClick={handleCopyClean}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition ${
              copiedType === "clean"
                ? "bg-[#5F7464] text-white border-[#5F7464] shadow-xs"
                : "bg-white text-[#3E4A3F] border-[#E2E0D5] hover:bg-[#FAF9F0] hover:border-[#5F7464]"
            }`}
          >
            {copiedType === "clean" ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Teks e-Rapor Disalin!</span>
              </>
            ) : (
              <>
                <FileText className="w-4 h-4 text-[#4A6B82]" />
                <span>Salin Teks e-Rapor</span>
              </>
            )}
          </button>

          {/* Salin Format WhatsApp Ortu */}
          <button
            type="button"
            id="btn-copy-wa"
            onClick={handleCopyWhatsApp}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition ${
              copiedType === "wa"
                ? "bg-[#5F7464] text-white border-[#5F7464] shadow-xs"
                : "bg-white text-[#3E4A3F] border-[#E2E0D5] hover:bg-[#FAF9F0] hover:border-[#5F7464]"
            }`}
          >
            {copiedType === "wa" ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Format WA Disalin!</span>
              </>
            ) : (
              <>
                <MessageSquare className="w-4 h-4 text-[#5F7464]" />
                <span>Format WhatsApp Ortu</span>
              </>
            )}
          </button>
        </div>

        {/* Row 2: PDF, Print, Save, Regenerate */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Unduh PDF */}
            <button
              type="button"
              id="btn-download-pdf"
              onClick={handleDownloadPdf}
              className="btn-natural-primary px-6 py-2.5 text-xs font-bold shadow-lg shadow-[#5F7464]/20 inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor PDF</span>
            </button>

            {/* Pratinjau Cetak Lembar Rapor */}
            <button
              type="button"
              id="btn-open-print-modal"
              onClick={onOpenPrintModal}
              className="btn-natural-secondary px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Pratinjau &amp; Cetak</span>
            </button>

            {/* Simpan ke Riwayat Siswa */}
            <button
              type="button"
              id="btn-save-record"
              onClick={handleSave}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border transition ${
                isSaved
                  ? "bg-[#E9EDEA] text-[#4A5A4D] border-[#5F7464]"
                  : "bg-white text-[#3E4A3F] border-[#E2E0D5] hover:bg-[#FAF9F0]"
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4 text-[#5F7464]" />
                  <span>Tersimpan di Kelas!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 text-[#5F7464]" />
                  <span>Simpan ke Roster Siswa</span>
                </>
              )}
            </button>
          </div>

          {/* Regenerate Button */}
          <button
            type="button"
            id="btn-regenerate-report"
            onClick={onRegenerate}
            disabled={isRegenerating}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#8A948C] hover:text-[#5F7464] transition rounded-full hover:bg-[#E9EDEA]"
            title="Generate variasi narasi lain"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRegenerating ? "animate-spin" : ""}`}
            />
            <span>Variasi Narasi Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
};
