import React, { useState } from "react";
import { NarrativeReportResult } from "../types";
import {
  X,
  Search,
  Trash2,
  Download,
  Copy,
  Check,
  Star,
  ExternalLink,
  Users,
  FileSpreadsheet,
} from "lucide-react";
import { exportReportToPdf } from "../utils/pdfExport";

interface SavedReportsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedReports: NarrativeReportResult[];
  onSelectReport: (report: NarrativeReportResult) => void;
  onDeleteReport: (id: string) => void;
  onClearAll: () => void;
}

export const SavedReportsDrawer: React.FC<SavedReportsDrawerProps> = ({
  isOpen,
  onClose,
  savedReports,
  onSelectReport,
  onDeleteReport,
  onClearAll,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredReports = savedReports.filter(
    (r) =>
      r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.grade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.dimension.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopyNarrative = async (report: NarrativeReportResult) => {
    const text = `${report.paragraph1}\n\n${report.paragraph2}`;
    await navigator.clipboard.writeText(text);
    setCopiedId(report.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportAllToText = () => {
    if (savedReports.length === 0) return;
    const allText = savedReports
      .map(
        (r, idx) => `=== ${idx + 1}. ${r.studentName.toUpperCase()} (${r.grade}) ===
Penilaian: ${r.bintangScore} Bintang (${r.predikatKarakter}) - ${r.dimension}

[Paragraf 1 - Apresiasi]
${r.paragraph1}

[Paragraf 2 - Pembinaan & Doa]
${r.paragraph2}

[Sinergi Rumah]
${r.rekomendasiWaliMurid}

Doa: ${r.doaPenutup}
--------------------------------------------------\n`
      )
      .join("\n");

    const blob = new Blob([allText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Rekap_Bintang_Akhlak_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
  };

  return (
    <div
      id="saved-reports-backdrop"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs transition-opacity"
    >
      <div
        id="saved-reports-drawer"
        className="w-full max-w-lg bg-[#FAF9F0] h-full shadow-2xl flex flex-col border-l border-[#E2E0D5]"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#E2E0D5] bg-[#E9EDEA]/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#5F7464] text-white flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-natural font-bold text-[#2C362E] text-base">
                Daftar Rapor Siswa Tersimpan
              </h3>
              <p className="text-xs text-[#8A948C]">
                {savedReports.length} laporan tersimpan di browser
              </p>
            </div>
          </div>
          <button
            id="btn-close-drawer"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8A948C] hover:text-[#3E4A3F] hover:bg-[#E9EDEA] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search and Batch Actions */}
        <div className="p-4 border-b border-[#E2E0D5] space-y-3 bg-[#FAF9F0]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8A948C] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Cari nama siswa atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-natural w-full pl-9 pr-4 py-2 text-xs"
            />
          </div>

          {savedReports.length > 0 && (
            <div className="flex items-center justify-between text-xs px-1">
              <button
                type="button"
                id="btn-export-all"
                onClick={handleExportAllToText}
                className="inline-flex items-center gap-1.5 text-[#5F7464] hover:text-[#4A5A4D] font-bold"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Unduh Rekap Semua (.txt)</span>
              </button>

              <button
                type="button"
                id="btn-clear-all"
                onClick={() => {
                  if (
                    confirm(
                      "Yakin ingin menghapus seluruh daftar rapor tersimpan?"
                    )
                  ) {
                    onClearAll();
                  }
                }}
                className="text-rose-600 hover:text-rose-700 font-medium"
              >
                Hapus Semua
              </button>
            </div>
          )}
        </div>

        {/* List of Reports */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredReports.length === 0 ? (
            <div className="text-center py-12 text-[#8A948C]">
              <Users className="w-10 h-10 mx-auto text-[#D5DDD7] mb-2" />
              <p className="font-serif-natural text-sm font-bold text-[#4A5A4D]">Belum ada siswa tersimpan</p>
              <p className="text-xs text-[#8A948C] mt-1 max-w-xs mx-auto">
                Laporan yang di-generate dapat disimpan dengan tombol &quot;Simpan ke Daftar Siswa&quot;.
              </p>
            </div>
          ) : (
            filteredReports.map((report) => (
              <div
                key={report.id}
                className="p-4 rounded-2xl border border-[#E2E0D5] hover:border-[#5F7464] bg-white shadow-xs transition space-y-2.5"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-serif-natural font-bold text-sm text-[#2C362E]">
                      {report.studentName}
                    </h4>
                    <p className="text-[11px] text-[#8A948C]">
                      {report.grade} • {report.dimension}
                    </p>
                  </div>

                  <div className="flex items-center gap-0.5 text-[#D98A2B]">
                    {[...Array(report.bintangScore)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#D98A2B]" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#4A5A4D] line-clamp-2 italic bg-[#FAF9F0] p-2.5 rounded-xl border border-[#E2E0D5] font-serif-natural">
                  &quot;{report.paragraph1}&quot;
                </p>

                {/* Actions per card */}
                <div className="flex items-center justify-between pt-1 text-xs border-t border-[#E2E0D5]">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectReport(report);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 font-bold text-[#5F7464] hover:text-[#4A5A4D]"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Buka Rapor</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyNarrative(report)}
                      className="p-1.5 text-[#8A948C] hover:text-[#3E4A3F] rounded-full hover:bg-[#E9EDEA]"
                      title="Salin Narasi"
                    >
                      {copiedId === report.id ? (
                        <Check className="w-3.5 h-3.5 text-[#5F7464]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => exportReportToPdf(report)}
                      className="p-1.5 text-[#8A948C] hover:text-[#5F7464] rounded-full hover:bg-[#E9EDEA]"
                      title="Unduh PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteReport(report.id)}
                      className="p-1.5 text-[#8A948C] hover:text-rose-600 rounded-full hover:bg-rose-50"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
