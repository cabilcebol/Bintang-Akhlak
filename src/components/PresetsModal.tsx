import React from "react";
import { X, BookOpen, Star, ArrowRight } from "lucide-react";
import { PRESET_STUDENTS } from "../data/presets";
import { StudentReportInput } from "../types";

interface PresetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (input: StudentReportInput) => void;
}

export const PresetsModal: React.FC<PresetsModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="presets-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
    >
      <div
        id="presets-modal-card"
        className="w-full max-w-xl bg-[#FAF9F0] rounded-2xl shadow-xl overflow-hidden border border-[#E2E0D5]"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E0D5] bg-[#E9EDEA]/60">
          <div className="flex items-center gap-2.5 text-[#2C362E] font-serif-natural font-bold text-base">
            <BookOpen className="w-4 h-4 text-[#5F7464]" />
            <span>Pilih Contoh Profil Siswa (Preset Siap Uji)</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8A948C] hover:text-[#3E4A3F] rounded-full hover:bg-[#E9EDEA] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-3.5 max-h-[75vh] overflow-y-auto">
          <p className="text-xs text-[#8A948C] mb-2">
            Pilih salah satu contoh data observasi siswa di bawah ini untuk mengisi formulir secara otomatis:
          </p>

          {PRESET_STUDENTS.map((preset, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-[#E2E0D5] hover:border-[#5F7464] bg-white hover:bg-[#FAF9F0]/80 transition cursor-pointer group shadow-xs"
              onClick={() => {
                onSelectPreset(preset.input);
                onClose();
              }}
            >
              <div className="flex justify-between items-start mb-1.5">
                <div className="font-serif-natural font-bold text-[#2C362E] text-xs sm:text-sm group-hover:text-[#5F7464] transition">
                  {preset.label}
                </div>
                <div className="flex items-center gap-0.5 text-[#D98A2B]">
                  {[...Array(preset.input.bintangScore)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#D98A2B]" />
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#8A948C] mb-3">
                {preset.description}
              </p>

              <div className="text-[11px] text-[#4A5A4D] space-y-1 bg-[#FAF9F0] p-3 rounded-xl border border-[#E2E0D5]">
                <div>
                  <span className="font-bold text-[#5F7464]">
                    Kelebihan:{" "}
                  </span>
                  <span className="line-clamp-1">{preset.input.strengths}</span>
                </div>
                <div>
                  <span className="font-bold text-[#8C5B3E]">
                    Pembinaan:{" "}
                  </span>
                  <span className="line-clamp-1">
                    {preset.input.growthAreas}
                  </span>
                </div>
              </div>

              <div className="flex justify-end mt-2.5">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5F7464] group-hover:translate-x-1 transition">
                  <span>Gunakan Preset Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
