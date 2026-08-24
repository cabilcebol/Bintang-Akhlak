import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check route
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", app: "Bintang Akhlak SDIT Report Generator" });
});

// Main narrative report generation endpoint
app.post("/api/narrative-report", async (req: Request, res: Response) => {
  try {
    const {
      studentName,
      grade,
      gender = "Laki-laki",
      strengths,
      growthAreas,
      dimension = "Ibadah & Akhlak",
      tone = "Hangat & Mendidik",
      semester = "Semester 1 (Ganjil)",
      schoolName = "SDIT Bintang Cendekia",
      teacherName = "Wali Kelas",
      bintangScore = 5,
    } = req.body;

    if (!studentName || !strengths) {
      return res.status(400).json({
        error: "Nama siswa dan kelebihan yang teramati wajib diisi.",
      });
    }

    const ai = getAiClient();
    const pronoun = gender === "Perempuan" ? "Ananda" : "Ananda";
    const titleChild = gender === "Perempuan" ? "sholehah" : "sholeh";

    const prompt = `
Anda adalah seorang Guru Wali Kelas SDIT (Sekolah Dasar Islam Terpadu) yang sangat bijaksana, penuh kasih sayang, santun, dan menguasai psikologi pendidikan anak Islami.

Tugas Anda adalah menyusun narasi laporan perkembangan karakter ("Catatan Rapor Bintang Akhlak") resmi untuk rapor siswa.

DATA SISWA:
- Nama Lengkap / Panggilan Siswa: ${studentName} (${pronoun})
- Kelas: ${grade || "SDIT"}
- Semester: ${semester}
- Dimensi Karakter Utama: ${dimension}
- Nilai Bintang Akhlak: ${bintangScore} dari 5 Bintang
- Aspek Kelebihan & Perilaku Positif yang Teramati: ${strengths}
- Aspek yang Perlu Ditingkatkan & Dikuatkan (Area of Growth): ${growthAreas || "Konsistensi dalam kebiasaan baik dan peningkatan kemandirian"}
- Gaya Bahasa / Nada Penyampaian: ${tone}
- Nama Sekolah: ${schoolName}

PANDUAN PENYUSUNAN NARASI (HARUS TEPAT 2 PARAGRAF):
1. **Paragraf 1 (Apresiasi & Capaian Karakter)**:
   - Mulai dengan apresiasi tulus atas perkembangan ${studentName} selama semester ini.
   - Uraikan perilaku positif dan kelebihan yang teramati secara spesifik dengan bahasa Indonesia baku, santun, hangat, dan bernuansa Islami (misal menyebutkan rasa syukur, adab, kesungguhan ibadah/tahfidz/sosial).
   - Hindari pujian klise berlebihan; gunakan kalimat yang membangun kepercayaan diri anak.

2. **Paragraf 2 (Area Pembinaan, Harapan & Doa Kasih Sayang)**:
   - Sampaikan hal-hal yang perlu ditingkatkan secara konstruktif dan penuh kelembutan (menggunakan kalimat dorongan, bukan vonis/negatif, misal: "Ananda diharapkan dapat terus melatih...", "Alangkah lebih indahnya jika Ananda semakin membiasakan...").
   - Sertakan ajakan sinergi pembiasaan bersama orang tua di rumah.
   - Tutup dengan doa penuh berkah bagi ananda agar senantiasa menjadi anak yang ${titleChild}, berilmu, dan istiqomah dalam kebaikan (misal: "Barakallahu fiik", doa penyejuk pandangan hati / qurrota a'yun).

Formatkan output dalam JSON terstruktur:
{
  "headlineHighlight": "1 kalimat ringkasan capaian utama siswa (misal: 'Ananda Rayyan menunjukkan semangat tinggi dalam tahfidz dan keteladanan adab sehari-hari.')",
  "paragraph1": "Teks lengkap paragraf pertama (Apresiasi)",
  "paragraph2": "Teks lengkap paragraf kedua (Pembinaan & Doa)",
  "fullNarrative": "Gabungan paragraf 1 dan paragraf 2 yang dipisahkan dengan dua baris baru (\\n\\n)",
  "bintangScore": ${bintangScore},
  "predikatKarakter": "Pilihan salah satu: Mumtaz (Istimewa) / Jayyid Jiddan (Sangat Baik) / Jayyid (Baik) / Maqbul (Cukup)",
  "rekomendasiWaliMurid": "1-2 poin saran praktis untuk orang tua mendampingi ananda di rumah",
  "doaPenutup": "Kalimat doa singkat penutup khas SDIT (misal: 'Semoga Allah Ta'ala senantiasa melimpahkan taufiq dan hidayah-Nya kepada Ananda...')",
  "whatsappText": "Format teks siap kirim ke WhatsApp Orang Tua (dengan salam Islami, nama siswa, bintang, narasi, dan doa)"
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction:
          "Anda adalah asisten cerdas guru SDIT terstandarisasi JSIT (Jaringan Sekolah Islam Terpadu) Indonesia yang menyusun narasi rapor karakter islami yang santun, elegan, mendidik, dan menyentuh hati.",
        temperature: 0.7,
      },
    });

    const responseText = response.text || "{}";
    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      // fallback in case of markdown formatting
      const cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedData = JSON.parse(cleaned);
    }

    return res.json({
      success: true,
      data: parsedData,
    });
  } catch (error: any) {
    console.error("Error generating narrative report:", error);
    return res.status(500).json({
      error: error.message || "Gagal menghasilkan narasi rapor karakter. Silakan coba kembali.",
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Bintang Akhlak SDIT Server running on http://localhost:${PORT}`);
  });
}

startServer();
