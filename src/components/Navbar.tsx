import React from "react";
import { Star, Users, Settings, BookOpen } from "lucide-react";

interface NavbarProps {
  savedCount: number;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onOpenPresets: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  savedCount,
  onOpenHistory,
  onOpenSettings,
  onOpenPresets,
}) => {
  return (
    <header
      id="main-navbar"
      className="bg-white border-b border-[#E2E0D5] sticky top-0 z-30 shadow-[0_2px_12px_rgba(95,116,100,0.04)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#5F7464] text-white flex items-center justify-center shadow-xs">
              <span className="font-serif-natural text-xl font-bold">B</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-natural font-bold text-xl text-[#2C362E] tracking-tight">
                  Bintang Akhlak
                </span>
                <span className="bg-[#E9EDEA] text-[#4A5A4D] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#D5DDD7]">
                  SDIT Edition
                </span>
              </div>
              <p className="text-[11px] uppercase tracking-widest text-[#8A948C] font-semibold hidden sm:block">
                SDIT Teacher Assistant • Rapor Karakter JSIT
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Contoh Profil Preset */}
            <button
              id="btn-nav-presets"
              onClick={onOpenPresets}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#E9EDEA] text-[#4A5A4D] hover:bg-[#DDE4DF] transition border border-[#D5DDD7]"
              title="Gunakan Contoh Profil Siswa"
            >
              <BookOpen className="w-4 h-4 text-[#5F7464]" />
              <span className="hidden sm:inline">Contoh Profil Siswa</span>
              <span className="sm:hidden">Preset</span>
            </button>

            {/* Riwayat Kelas */}
            <button
              id="btn-nav-history"
              onClick={onOpenHistory}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-white text-[#3E4A3F] hover:bg-[#F7F6EE] transition border border-[#E2E0D5]"
              title="Daftar Rapor Siswa Tersimpan"
            >
              <Users className="w-4 h-4 text-[#5F7464]" />
              <span>Daftar Siswa</span>
              {savedCount > 0 && (
                <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold leading-none text-white bg-[#5F7464] rounded-full">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Pengaturan Default */}
            <button
              id="btn-nav-settings"
              onClick={onOpenSettings}
              className="p-2.5 text-[#5F7464] hover:text-[#2C362E] rounded-full hover:bg-[#E9EDEA] border border-transparent hover:border-[#D5DDD7] transition"
              title="Pengaturan Kop Sekolah & Guru"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
