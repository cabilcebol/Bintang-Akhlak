import React, { useState, useEffect } from "react";
import { StudentReportInput, NarrativeReportResult } from "./types";
import { PRESET_STUDENTS } from "./data/presets";
import { Navbar } from "./components/Navbar";
import { StudentForm } from "./components/StudentForm";
import { ReportResultView } from "./components/ReportResultView";
import { SavedReportsDrawer } from "./components/SavedReportsDrawer";
import { SettingsModal } from "./components/SettingsModal";
import { PresetsModal } from "./components/PresetsModal";
import { PrintPreviewModal } from "./components/PrintPreviewModal";
import confetti from "canvas-confetti";
import {
  Sparkles,
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  Heart,
  Lightbulb,
} from "lucide-react";

const DEFAULT_SETTINGS_KEY = "bintang_akhlak_settings";
const SAVED_REPORTS_KEY = "bintang_akhlak_saved_reports";

export default function App() {
  // App Settings
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem(DEFAULT_SETTINGS_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return {
      schoolName: "SDIT Bintang Cendekia Cemerlang",
      teacherName: "Ust. Ahmad Fauzan, S.Pd.I",
      semester: "Semester Ganjil (Tahun Ajaran 2025/2026)",
    };
  });

  // Form State
  const [formData, setFormData] = useState<StudentReportInput>(() => {
    return {
      ...PRESET_STUDENTS[0].input,
      schoolName: settings.schoolName,
      teacherName: settings.teacherName,
      semester: settings.semester,
    };
  });

  // Output & UI States
  const [currentReport, setCurrentReport] =
    useState<NarrativeReportResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modals & Drawers
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPresetsOpen, setIsPresetsOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Saved Reports in LocalStorage
  const [savedReports, setSavedReports] = useState<NarrativeReportResult[]>(
    () => {
      const saved = localStorage.getItem(SAVED_REPORTS_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [];
        }
      }
      return [];
    }
  );

  // Save reports to localStorage
  useEffect(() => {
    localStorage.setItem(SAVED_REPORTS_KEY, JSON.stringify(savedReports));
  }, [savedReports]);

  // Save settings to localStorage
  const handleSaveSettings = (newSettings: {
    schoolName: string;
    teacherName: string;
    semester: string;
  }) => {
    setSettings(newSettings);
    localStorage.setItem(DEFAULT_SETTINGS_KEY, JSON.stringify(newSettings));
    setFormData((prev) => ({
      ...prev,
      schoolName: newSettings.schoolName,
      teacherName: newSettings.teacherName,
      semester: newSettings.semester,
    }));
  };

  const handleFormChange = (updates: Partial<StudentReportInput>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleResetForm = () => {
    setFormData({
      studentName: "",
      grade: "Kelas 3 - Utsman",
      gender: "Laki-laki",
      strengths: "",
      growthAreas: "",
      dimension: "Komprehensif (Semua Dimensi)",
      tone: "Hangat & Penuh Doa",
      semester: settings.semester,
      schoolName: settings.schoolName,
      teacherName: settings.teacherName,
      bintangScore: 5,
    });
    setError(null);
  };

  const handleSelectPreset = (presetInput: StudentReportInput) => {
    setFormData({
      ...presetInput,
      schoolName: settings.schoolName,
      teacherName: settings.teacherName,
      semester: settings.semester,
    });
    setError(null);
  };

  // Generate Report via /api/narrative-report
  const generateNarrative = async (isRegen = false) => {
    if (isRegen) {
      setIsRegenerating(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      const response = await fetch("/api/narrative-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(
          json.error || "Terjadi kesalahan saat memproses laporan dengan AI."
        );
      }

      const generatedData = json.data;
      const newReport: NarrativeReportResult = {
        id: `report_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        studentName: formData.studentName,
        grade: formData.grade,
        gender: formData.gender,
        dimension: formData.dimension,
        bintangScore: formData.bintangScore,
        predikatKarakter:
          generatedData.predikatKarakter ||
          (formData.bintangScore === 5 ? "Mumtaz" : "Jayyid Jiddan"),
        headlineHighlight: generatedData.headlineHighlight || "",
        paragraph1: generatedData.paragraph1 || "",
        paragraph2: generatedData.paragraph2 || "",
        fullNarrative:
          generatedData.fullNarrative ||
          `${generatedData.paragraph1}\n\n${generatedData.paragraph2}`,
        rekomendasiWaliMurid: generatedData.rekomendasiWaliMurid || "",
        doaPenutup: generatedData.doaPenutup || "Barakallahu fiik.",
        whatsappText: generatedData.whatsappText || "",
        semester: formData.semester,
        schoolName: formData.schoolName,
        teacherName: formData.teacherName,
        createdAt: new Date().toISOString(),
      };

      setCurrentReport(newReport);

      // Trigger soft celebratory confetti
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#10b981", "#f59e0b", "#3b82f6", "#14b8a6"],
      });
    } catch (err: any) {
      console.error(err);
      setError(
        err.message ||
          "Gagal menghubungi layanan AI. Pastikan server aktif dan coba lagi."
      );
    } finally {
      setIsLoading(false);
      setIsRegenerating(false);
    }
  };

  const handleUpdateReport = (updated: Partial<NarrativeReportResult>) => {
    if (!currentReport) return;
    const merged = { ...currentReport, ...updated };
    setCurrentReport(merged);

    // Also update in savedReports if it's already saved
    setSavedReports((prev) =>
      prev.map((r) => (r.id === merged.id ? merged : r))
    );
  };

  const handleSaveToHistory = (report: NarrativeReportResult) => {
    setSavedReports((prev) => {
      const existsIndex = prev.findIndex((r) => r.id === report.id);
      if (existsIndex >= 0) {
        const copy = [...prev];
        copy[existsIndex] = report;
        return copy;
      } else {
        return [report, ...prev];
      }
    });
  };

  const handleDeleteSavedReport = (id: string) => {
    setSavedReports((prev) => prev.filter((r) => r.id !== id));
  };

  const handleClearAllSaved = () => {
    setSavedReports([]);
  };

  const handleSelectSavedReport = (report: NarrativeReportResult) => {
    setCurrentReport(report);
    setFormData({
      studentName: report.studentName,
      grade: report.grade,
      gender: report.gender,
      strengths: formData.strengths || report.paragraph1,
      growthAreas: formData.growthAreas || report.paragraph2,
      dimension: report.dimension,
      tone: formData.tone,
      semester: report.semester,
      schoolName: report.schoolName,
      teacherName: report.teacherName,
      bintangScore: report.bintangScore,
    });
  };

  return (
    <div className="min-h-screen bg-[#FDFCF6] text-[#3E4A3F] flex flex-col font-sans">
      {/* Top Navigation */}
      <Navbar
        savedCount={savedReports.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenPresets={() => setIsPresetsOpen(true)}
      />

      {/* Hero Sub-header Info */}
      <div className="bg-[#4A5A4D] text-[#FAF9F0] py-6 px-4 sm:px-6 lg:px-8 border-b border-[#3E4A3F] shadow-[0_4px_20px_rgba(95,116,100,0.08)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3E4A3F] text-[#D5DDD7] text-xs font-semibold mb-2 border border-[#5F7464]">
              <Sparkles className="w-3.5 h-3.5 text-[#D98A2B]" />
              <span>Sistem Rapor Karakter Islami JSIT &amp; Merdeka Belajar</span>
            </div>
            <h1 className="font-serif-natural text-xl md:text-2xl font-bold tracking-tight text-[#FAF9F0]">
              Generator Narasi Rapor Bintang Akhlak SDIT
            </h1>
            <p className="text-xs md:text-sm text-[#D5DDD7] mt-1 max-w-2xl">
              Susun catatan perkembangan karakter 2 paragraf yang santun, apresiatif, konstruktif, dan penuh doa untuk rapor siswa dan laporan penghubung orang tua.
            </p>
          </div>

          {/* Quick Info Badges */}
          <div className="flex flex-wrap gap-2 text-xs">
            <div className="bg-[#3E4A3F]/80 px-3.5 py-1.5 rounded-full border border-[#5F7464] flex items-center gap-2 text-[#FAF9F0]">
              <BookOpen className="w-3.5 h-3.5 text-[#D98A2B]" />
              <span className="font-medium">{settings.schoolName}</span>
            </div>
            <div className="bg-[#3E4A3F]/80 px-3.5 py-1.5 rounded-full border border-[#5F7464] flex items-center gap-2 text-[#FAF9F0]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#A3B899]" />
              <span className="font-medium">{settings.teacherName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-bold">Perhatian: </span>
              {error}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            <StudentForm
              formData={formData}
              onChange={handleFormChange}
              onSubmit={() => generateNarrative(false)}
              isLoading={isLoading}
              onReset={handleResetForm}
            />

            {/* Quick Tips Box for Teachers */}
            <div className="bg-[#FAF9F0] rounded-2xl border border-[#E2E0D5] p-5 text-xs text-[#3E4A3F] space-y-2">
              <div className="font-bold flex items-center gap-1.5 text-[#4A5A4D]">
                <Lightbulb className="w-4 h-4 text-[#C27838]" />
                <span className="font-serif-natural text-sm">Tips Penyusunan Narasi Rapor SDIT:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-[#4A5A4D] pl-1 leading-relaxed">
                <li>
                  Gunakan tombol <strong className="text-[#3E4A3F]">+ Tag Cepat</strong> untuk memasukkan indikator perilaku umum dengan 1 klik.
                </li>
                <li>
                  Narasi yang dihasilkan otomatis terbagi dalam <strong className="text-[#3E4A3F]">2 paragraf</strong> (Paragraf 1: Apresiasi, Paragraf 2: Pembinaan &amp; Doa).
                </li>
                <li>
                  Anda dapat menyunting langsung teks di kolom pratinjau sebelum menyalin atau mengunduh PDF.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Output & Studio View (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6">
            {currentReport ? (
              <ReportResultView
                report={currentReport}
                onUpdateReport={handleUpdateReport}
                onSaveToHistory={handleSaveToHistory}
                onRegenerate={() => generateNarrative(true)}
                onOpenPrintModal={() => setIsPrintModalOpen(true)}
                isRegenerating={isRegenerating}
              />
            ) : (
              /* Empty State / Initial Guide */
              <div className="card-natural border-dashed border-[#D5DDD7] p-8 sm:p-12 text-center text-[#8A948C] space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#E9EDEA] text-[#5F7464] flex items-center justify-center mx-auto border border-[#D5DDD7]">
                  <Award className="w-8 h-8" />
                </div>
                <div className="max-w-md mx-auto">
                  <h3 className="font-serif-natural text-lg font-bold text-[#2C362E]">
                    Belum Ada Narasi yang Dihasilkan
                  </h3>
                  <p className="text-xs text-[#8A948C] mt-1.5 leading-relaxed">
                    Isi data observasi di formulir sebelah kiri atau pilih salah satu <strong>Contoh Profil Siswa</strong> di bagian atas untuk melihat hasil narasi 2 paragraf beserta format ekspor PDF.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    id="btn-empty-load-preset"
                    onClick={() => setIsPresetsOpen(true)}
                    className="btn-natural-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold shadow-md shadow-[#5F7464]/20 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Muat Contoh Profil Siswa (1-Klik)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modals & Drawers */}
      <SavedReportsDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        savedReports={savedReports}
        onSelectReport={handleSelectSavedReport}
        onDeleteReport={handleDeleteSavedReport}
        onClearAll={handleClearAllSaved}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        defaultSchoolName={settings.schoolName}
        defaultTeacherName={settings.teacherName}
        defaultSemester={settings.semester}
        onSaveSettings={handleSaveSettings}
      />

      <PresetsModal
        isOpen={isPresetsOpen}
        onClose={() => setIsPresetsOpen(false)}
        onSelectPreset={handleSelectPreset}
      />

      {currentReport && isPrintModalOpen && (
        <PrintPreviewModal
          report={currentReport}
          onClose={() => setIsPrintModalOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-[#E2E0D5] bg-[#FAF9F0] py-6 mt-12 text-center text-xs text-[#8A948C]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-medium text-[#4A5A4D]">
            Bintang Akhlak SDIT • Asisten Guru untuk Laporan Perkembangan Karakter Islami
          </p>
          <p className="text-[11px] text-[#8A948C]">
            Diberdayakan oleh Google Gemini AI &amp; Jaringan Sekolah Islam Terpadu (JSIT)
          </p>
        </div>
      </footer>
    </div>
  );
}
