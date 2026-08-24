import { PresetStudent } from "../types";

export const DIMENSIONS = [
  {
    id: "Komprehensif (Semua Dimensi)",
    name: "Komprehensif (Menyeluruh)",
    desc: "Mencakup Ibadah, Tahfidz, Adab, & Sosial",
    icon: "Sparkles",
  },
  {
    id: "Ibadah & Sholat",
    name: "Ibadah & Sholat",
    desc: "Sholat Fardhu/Dhuha, Wudhu, & Dzikir",
    icon: "Flame",
  },
  {
    id: "Al-Qur'an & Tahfidz",
    name: "Tahfidz & Al-Qur'an",
    desc: "Ziyadah, Muraja'ah, Makhraj, & Tartil",
    icon: "BookOpen",
  },
  {
    id: "Akhlakul Karimah & Adab",
    name: "Adab & Kesantunan",
    desc: "Santun, Jujur, Tawadhu, & Birrul Walidain",
    icon: "HeartHandshake",
  },
  {
    id: "Kemandirian & Tanggung Jawab",
    name: "Kemandirian & Disiplin",
    desc: "Tertib Loker, Kebersihan, & Disiplin Tugas",
    icon: "CheckCircle2",
  },
  {
    id: "Sosial & Ukhuwah",
    name: "Sosial & Ukhuwah",
    desc: "Tolong-menolong, Empati, & Kerjasama",
    icon: "Users",
  },
] as const;

export const QUICK_STRENGTH_TAGS = [
  "Rajin sholat dhuha & dzikir dengan tertib",
  "Hafalan juz 30 mutqin dan tartil",
  "Suka menolong teman dan empati tinggi",
  "Santun dalam bertutur kata kepada guru",
  "Disiplin merapikan alat belajar & loker",
  "Inisiatif memimpin doa dan tilawah kelas",
  "Adab makan dan minum sesuai sunnah",
  "Jujur dan dapat dipercaya dalam amanah",
  "Senang berbagi dan menjenguk teman sakit",
  "Fokus menyimak arahan ustadz/ustadzah",
];

export const QUICK_GROWTH_TAGS = [
  "Perlu meningkatkan ketenangan & kekhusyuan saat sholat",
  "Perlu lebih konsisten dalam muraja'ah tahfidz di rumah",
  "Perlu melatih kemandirian dalam menyiapkan perlengkapan",
  "Perlu lebih percaya diri saat tampil membaca Al-Qur'an",
  "Perlu menjaga ketertiban shaf dan tidak bergurau saat wudhu",
  "Perlu melatih kesabaran saat antre dan bermain bersama",
  "Perlu lebih berani bertanya jika belum memahami materi",
  "Perlu meningkatkan kerapian tulisan dan catatan harian",
];

export const PRESET_STUDENTS: PresetStudent[] = [
  {
    label: "Muhammad Rayyan (Teladan Tahfidz)",
    description: "Siswa kelas 3, unggul dalam muraja'ah & adab santun, perlu lebih tenang saat dzikir",
    input: {
      studentName: "Muhammad Rayyan Al-Fatih",
      grade: "Kelas 3 - Utsman bin Affan",
      gender: "Laki-laki",
      strengths: "Sangat rajin dan antusias dalam halaqah tahfidz (mencapai target mutqin Juz 30), santun bertutur kata kepada ustadz dan ustadzah, serta selalu siap menolong teman yang kesulitan.",
      growthAreas: "Perlu dibimbing untuk meningkatkan kekhusyuan dan ketenangan saat sholat berjamaah serta tidak tergesa-gesa saat berdzikir sesudah sholat.",
      dimension: "Komprehensif (Semua Dimensi)",
      tone: "Hangat & Penuh Doa",
      semester: "Semester Ganjil (Tahun Ajaran 2025/2026)",
      schoolName: "SDIT Bintang Cendekia Cemerlang",
      teacherName: "Ust. Ahmad Fauzan, S.Pd.I",
      bintangScore: 5,
    },
  },
  {
    label: "Aisyah Humaira (Aktif & Empatik)",
    description: "Siswi kelas 2, ramah, gemar berbagi, perlu melatih kemandirian merapikan barang",
    input: {
      studentName: "Aisyah Humaira Azzahra",
      grade: "Kelas 2 - Siti Khadijah",
      gender: "Perempuan",
      strengths: "Memiliki kepekaan sosial yang luar biasa, gemar berbagi bekal, sopan dalam bertegur sapa, dan disiplin dalam membiasakan adab makan islami.",
      growthAreas: "Perlu bimbingan pembiasaan merapikan kembali alat tulis dan tempat minum ke dalam tas secara mandiri setelah selesai belajar.",
      dimension: "Akhlakul Karimah & Adab",
      tone: "Apresiatif & Memotivasi",
      semester: "Semester Ganjil (Tahun Ajaran 2025/2026)",
      schoolName: "SDIT Bintang Cendekia Cemerlang",
      teacherName: "Usth. Nurul Hidayah, S.Pd",
      bintangScore: 4,
    },
  },
  {
    label: "Fathir Rahman (Disiplin & Kepemimpinan)",
    description: "Siswa kelas 5, inisiatif sholat tepat waktu, perlu melatih kesabaran komunikasi",
    input: {
      studentName: "Fathir Ar-Rahman",
      grade: "Kelas 5 - Ali bin Abi Thalib",
      gender: "Laki-laki",
      strengths: "Menunjukkan jiwa kepemimpinan islami yang baik, selalu bergegas saat adzan berkumandang, menjaga kebersihan kelas, dan konsisten menyetorkan tilawah harian.",
      growthAreas: "Perlu melatih kelembutan lisan dan kesabaran saat memberikan masukan kepada anggota kelompok.",
      dimension: "Ibadah & Sholat",
      tone: "Formal & Standar JSIT",
      semester: "Semester Ganjil (Tahun Ajaran 2025/2026)",
      schoolName: "SDIT Bintang Cendekia Cemerlang",
      teacherName: "Ust. Rahmat Hidayat, M.Pd",
      bintangScore: 5,
    },
  },
];
