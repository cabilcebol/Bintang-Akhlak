export type Gender = "Laki-laki" | "Perempuan";

export type CharacterDimension =
  | "Ibadah & Sholat"
  | "Al-Qur'an & Tahfidz"
  | "Akhlakul Karimah & Adab"
  | "Kemandirian & Tanggung Jawab"
  | "Sosial & Ukhuwah"
  | "Komprehensif (Semua Dimensi)";

export type ToneStyle =
  | "Hangat & Penuh Doa"
  | "Formal & Standar JSIT"
  | "Apresiatif & Memotivasi"
  | "Pembinaan Lembut";

export interface StudentReportInput {
  studentName: string;
  grade: string;
  gender: Gender;
  strengths: string;
  growthAreas: string;
  dimension: CharacterDimension;
  tone: ToneStyle;
  semester: string;
  schoolName: string;
  teacherName: string;
  bintangScore: number;
}

export interface NarrativeReportResult {
  id: string;
  studentName: string;
  grade: string;
  gender: Gender;
  dimension: CharacterDimension;
  bintangScore: number;
  predikatKarakter: string;
  headlineHighlight: string;
  paragraph1: string;
  paragraph2: string;
  fullNarrative: string;
  rekomendasiWaliMurid: string;
  doaPenutup: string;
  whatsappText: string;
  semester: string;
  schoolName: string;
  teacherName: string;
  createdAt: string;
}

export interface PresetStudent {
  label: string;
  description: string;
  input: StudentReportInput;
}
