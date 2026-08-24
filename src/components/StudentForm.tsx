import React from "react";
import {
  StudentReportInput,
  CharacterDimension,
  Gender,
  ToneStyle,
} from "../types";
import {
  DIMENSIONS,
  QUICK_STRENGTH_TAGS,
  QUICK_GROWTH_TAGS,
} from "../data/presets";
import {
  Sparkles,
  Star,
  Plus,
  RotateCcw,
  BookOpen,
  HeartHandshake,
  Flame,
  CheckCircle2,
  Users,
  Award,
} from "lucide-react";

interface StudentFormProps {
  formData: StudentReportInput;
  onChange: (data: Partial<StudentReportInput>) => void;
  onSubmit: () => void;
  isLoading: boolean;
  onReset: () => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({
  formData,
  onChange,
  onSubmit,
  isLoading,
  onReset,
}) => {
  const getDimensionIcon = (dim: string) => {
    switch (dim) {
      case "Ibadah & Sholat":
        return <Flame className="w-4 h-4 text-[#C27838]" />;
      case "Al-Qur'an & Tahfidz":
        return <BookOpen className="w-4 h-4 text-[#5F7464]" />;
      case "Akhlakul Karimah & Adab":
        return <HeartHandshake className="w-4 h-4 text-[#A86455]" />;
      case "Kemandirian & Tanggung Jawab":
        return <CheckCircle2 className="w-4 h-4 text-[#4A6B82]" />;
      case "Sosial & Ukhuwah":
        return <Users className="w-4 h-4 text-[#5F7464]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#5F7464]" />;
    }
  };

  const addStrengthTag = (tag: string) => {
    if (!formData.strengths.trim()) {
      onChange({ strengths: tag });
    } else if (!formData.strengths.includes(tag)) {
      onChange({ strengths: `${formData.strengths.trim()}, ${tag.toLowerCase()}` });
    }
  };

  const addGrowthTag = (tag: string) => {
    if (!formData.growthAreas.trim()) {
      onChange({ growthAreas: tag });
    } else if (!formData.growthAreas.includes(tag)) {
      onChange({
        growthAreas: `${formData.growthAreas.trim()}, ${tag.toLowerCase()}`,
      });
    }
  };

  const getStarLabel = (rating: number) => {
    switch (rating) {
      case 5:
        return "5 Bintang - Mumtaz (Istimewa)";
      case 4:
        return "4 Bintang - Jayyid Jiddan (Sangat Baik)";
      case 3:
        return "3 Bintang - Jayyid (Baik)";
      case 2:
        return "2 Bintang - Maqbul (Cukup)";
      default:
        return "1 Bintang - Perlu Pembinaan";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName.trim()) {
      alert("Silakan isi nama siswa terlebih dahulu.");
      return;
    }
    if (!formData.strengths.trim()) {
      alert("Silakan isi catatan kelebihan yang teramati.");
      return;
    }
    onSubmit();
  };

  return (
    <form
      id="student-report-form"
      onSubmit={handleSubmit}
      className="card-natural p-6 sm:p-8 space-y-6"
    >
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-[#E2E0D5] pb-4">
        <div>
          <h2 className="font-serif-natural text-lg font-bold text-[#5F7464] flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5F7464]"></span>
            Input Observasi Karakter Siswa
          </h2>
          <p className="text-xs text-[#8A948C] mt-0.5">
            Lengkapi data observasi karakter untuk menghasilkan narasi 2 paragraf resmi.
          </p>
        </div>
        <button
          type="button"
          id="btn-reset-form"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A948C] hover:text-[#3E4A3F] transition px-2.5 py-1 rounded-full hover:bg-[#E9EDEA]"
          title="Reset Formulir"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Row 1: Student Name, Grade, Gender */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        {/* Nama Siswa */}
        <div className="sm:col-span-6">
          <label
            htmlFor="input-student-name"
            className="block text-[11px] uppercase font-bold text-[#8A948C] mb-1.5"
          >
            Nama Siswa/i <span className="text-rose-500">*</span>
          </label>
          <input
            id="input-student-name"
            type="text"
            required
            placeholder="Contoh: Ahmad Fauzan Ridwan"
            value={formData.studentName}
            onChange={(e) => onChange({ studentName: e.target.value })}
            className="input-natural w-full px-3.5 py-2.5 text-sm"
          />
        </div>

        {/* Kelas / Rombel */}
        <div className="sm:col-span-3">
          <label
            htmlFor="input-student-grade"
            className="block text-[11px] uppercase font-bold text-[#8A948C] mb-1.5"
          >
            Kelas / Rombel
          </label>
          <input
            id="input-student-grade"
            type="text"
            placeholder="Contoh: 3-A (Abu Bakar)"
            value={formData.grade}
            onChange={(e) => onChange({ grade: e.target.value })}
            className="input-natural w-full px-3.5 py-2.5 text-sm"
          />
        </div>

        {/* Jenis Kelamin */}
        <div className="sm:col-span-3">
          <label
            htmlFor="select-student-gender"
            className="block text-[11px] uppercase font-bold text-[#8A948C] mb-1.5"
          >
            Panggilan / Gender
          </label>
          <select
            id="select-student-gender"
            value={formData.gender}
            onChange={(e) => onChange({ gender: e.target.value as Gender })}
            className="input-natural w-full px-3.5 py-2.5 text-sm"
          >
            <option value="Laki-laki">Ananda (Laki-laki)</option>
            <option value="Perempuan">Ananda (Perempuan)</option>
          </select>
        </div>
      </div>

      {/* Row 2: Bintang Akhlak Rating & Dimensi Karakter */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-1">
        {/* Nilai Bintang */}
        <div className="sm:col-span-6 bg-[#FAF9F0] p-4 rounded-2xl border border-[#E2E0D5]">
          <div className="flex justify-between items-center mb-2">
            <label
              htmlFor="star-rating-selector"
              className="text-xs font-bold text-[#4A5A4D] flex items-center gap-1.5"
            >
              <Star className="w-3.5 h-3.5 fill-[#C27838] text-[#C27838]" />
              Bintang Akhlak
            </label>
            <span className="text-[10px] font-bold text-[#4A5A4D] bg-[#E9EDEA] px-2.5 py-0.5 rounded-full border border-[#D5DDD7]">
              {getStarLabel(formData.bintangScore)}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                id={`btn-star-${star}`}
                onClick={() => onChange({ bintangScore: star })}
                className="p-1 rounded-md hover:scale-110 transition focus:outline-none"
                title={`${star} Bintang`}
              >
                <Star
                  className={`w-6 h-6 ${
                    star <= formData.bintangScore
                      ? "fill-[#D98A2B] text-[#D98A2B] drop-shadow-xs"
                      : "text-[#D5DDD7]"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Gaya Bahasa / Tone */}
        <div className="sm:col-span-6 bg-[#FAF9F0] p-4 rounded-2xl border border-[#E2E0D5]">
          <label
            htmlFor="select-tone-style"
            className="block text-xs font-bold text-[#4A5A4D] mb-1.5 flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5 text-[#5F7464]" />
            Gaya Bahasa Narasi Rapor
          </label>
          <select
            id="select-tone-style"
            value={formData.tone}
            onChange={(e) => onChange({ tone: e.target.value as ToneStyle })}
            className="input-natural w-full px-3 py-2 text-xs md:text-sm font-medium text-[#3E4A3F]"
          >
            <option value="Hangat & Penuh Doa">
              🌿 Hangat, Santun & Penuh Doa (Rekomendasi SDIT)
            </option>
            <option value="Formal & Standar JSIT">
              🏛️ Formal & Berstandar JSIT
            </option>
            <option value="Apresiatif & Memotivasi">
              ✨ Apresiatif & Pembangkit Semangat
            </option>
            <option value="Pembinaan Lembut">
              🌱 Edukatif & Pembinaan Lembut
            </option>
          </select>
        </div>
      </div>

      {/* Dimensi Karakter Utama Tabs */}
      <div>
        <label className="block text-[11px] uppercase font-bold text-[#8A948C] mb-2">
          Fokus Dimensi Karakter yang Disorot
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {DIMENSIONS.map((dim) => {
            const isSelected = formData.dimension === dim.id;
            return (
              <button
                key={dim.id}
                type="button"
                id={`btn-dim-${dim.id.replace(/[^a-zA-Z0-9]/g, "-")}`}
                onClick={() =>
                  onChange({ dimension: dim.id as CharacterDimension })
                }
                className={`flex items-start gap-2.5 p-3 rounded-2xl text-left border transition text-xs ${
                  isSelected
                    ? "bg-[#E9EDEA] border-[#5F7464] text-[#2C362E] font-semibold ring-1 ring-[#5F7464]"
                    : "bg-white border-[#E2E0D5] text-[#4A5A4D] hover:bg-[#FAF9F0]"
                }`}
              >
                <div className="mt-0.5">{getDimensionIcon(dim.id)}</div>
                <div className="min-w-0">
                  <div className="font-semibold truncate text-[#3E4A3F]">{dim.name}</div>
                  <div className="text-[10px] text-[#8A948C] truncate">
                    {dim.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Kelebihan yang Teramati (Observed Strengths) */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label
            htmlFor="input-strengths"
            className="block text-[11px] uppercase font-bold text-[#8A948C] flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-[#5F7464]"></span>
            Kelebihan (Strengths) <span className="text-rose-500">*</span>
          </label>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A948C]">
            Paragraf 1 (Apresiasi)
          </span>
        </div>

        <textarea
          id="input-strengths"
          required
          rows={3}
          placeholder="Contoh: Sangat rajin sholat dhuha, hafalan juz 30 mutqin dan tartil, suka menolong teman, sopan kepada ustadz/ustadzah..."
          value={formData.strengths}
          onChange={(e) => onChange({ strengths: e.target.value })}
          className="input-natural w-full px-3.5 py-2.5 text-sm resize-y"
        />

        {/* Quick Tag Chips for Strengths */}
        <div>
          <div className="text-[11px] font-medium text-[#8A948C] mb-1.5 flex items-center gap-1">
            <Plus className="w-3 h-3 text-[#5F7464]" />
            <span>Klik untuk tambah cepat indikator kebaikan:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_STRENGTH_TAGS.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                id={`btn-tag-str-${idx}`}
                onClick={() => addStrengthTag(tag)}
                className="tag-strength-natural cursor-pointer"
              >
                <span>+ {tag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Aspek Pembinaan / Areas for Growth */}
      <div className="space-y-2 pt-1">
        <div className="flex justify-between items-center">
          <label
            htmlFor="input-growth-areas"
            className="block text-[11px] uppercase font-bold text-[#8A948C] flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-[#C27838]"></span>
            Perlu Bimbingan (Growth Areas)
          </label>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A948C]">
            Paragraf 2 (Pembinaan &amp; Doa)
          </span>
        </div>

        <textarea
          id="input-growth-areas"
          rows={3}
          placeholder="Contoh: Perlu dibimbing untuk meningkatkan kekhusyuan dan ketenangan saat sholat berjamaah serta lebih mandiri merapikan perlengkapan..."
          value={formData.growthAreas}
          onChange={(e) => onChange({ growthAreas: e.target.value })}
          className="input-natural w-full px-3.5 py-2.5 text-sm resize-y italic"
        />

        {/* Quick Tag Chips for Growth Areas */}
        <div>
          <div className="text-[11px] font-medium text-[#8A948C] mb-1.5 flex items-center gap-1">
            <Plus className="w-3 h-3 text-[#C27838]" />
            <span>Klik untuk tambah cepat indikator pembinaan:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_GROWTH_TAGS.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                id={`btn-tag-gro-${idx}`}
                onClick={() => addGrowthTag(tag)}
                className="tag-growth-natural cursor-pointer"
              >
                <span>+ {tag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          id="btn-generate-narrative"
          disabled={isLoading}
          className="btn-natural-primary w-full py-4 px-6 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#5F7464]/20 disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Menyusun Narasi Rapor Islami dengan AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4.5 h-4.5 text-amber-200 fill-amber-200" />
              <span>Generasi Narasi Rapor Gemini AI</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
