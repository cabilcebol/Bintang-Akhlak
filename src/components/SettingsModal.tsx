import React, { useState } from "react";
import { X, Settings, School, User, Calendar, Check } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSchoolName: string;
  defaultTeacherName: string;
  defaultSemester: string;
  onSaveSettings: (settings: {
    schoolName: string;
    teacherName: string;
    semester: string;
  }) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  defaultSchoolName,
  defaultTeacherName,
  defaultSemester,
  onSaveSettings,
}) => {
  const [schoolName, setSchoolName] = useState(defaultSchoolName);
  const [teacherName, setTeacherName] = useState(defaultTeacherName);
  const [semester, setSemester] = useState(defaultSemester);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({ schoolName, teacherName, semester });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div
      id="settings-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
    >
      <div
        id="settings-modal-card"
        className="w-full max-w-md bg-[#FAF9F0] rounded-2xl shadow-xl overflow-hidden border border-[#E2E0D5]"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E0D5] bg-[#E9EDEA]/60">
          <div className="flex items-center gap-2 text-[#2C362E] font-serif-natural font-bold text-base">
            <Settings className="w-4 h-4 text-[#5F7464]" />
            <span>Pengaturan Sekolah &amp; Wali Kelas</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8A948C] hover:text-[#3E4A3F] rounded-full hover:bg-[#E9EDEA] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#3E4A3F] mb-1.5 flex items-center gap-1.5">
              <School className="w-3.5 h-3.5 text-[#5F7464]" />
              <span>Nama Sekolah SDIT (Kop Surat):</span>
            </label>
            <input
              type="text"
              required
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              className="input-natural w-full px-3.5 py-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block font-bold text-[#3E4A3F] mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#5F7464]" />
              <span>Nama Wali Kelas / Guru Pengampu:</span>
            </label>
            <input
              type="text"
              required
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="input-natural w-full px-3.5 py-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block font-bold text-[#3E4A3F] mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#5F7464]" />
              <span>Semester &amp; Tahun Ajaran:</span>
            </label>
            <input
              type="text"
              required
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="input-natural w-full px-3.5 py-2.5 text-xs"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-[#4A5A4D] hover:bg-[#E9EDEA] font-semibold transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-natural-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold shadow-md shadow-[#5F7464]/20 transition"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Tersimpan!</span>
                </>
              ) : (
                <span>Simpan Pengaturan</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
