
export interface RPMData {
  satuanPendidikan: string;
  namaGuru: string;
  nipGuru: string;
  namaKepsek: string;
  nipKepsek: string;
  jenjang: 'SD' | 'SMP' | 'SMA';
  kelas: string;
  mapel: string;
  cp: string;
  tpInput: string;
  materi: string;
  jumlahPertemuan: number;
  durasi: string;
  modelPembelajaran: string[]; // Array of strings per meeting
  dimensiProfil: string[];
  pancaCinta: string[];
  
  // Generated content (filled by AI or templates)
  tpFinal: string[];
  profilMurid: string;
  lintasDisiplin: string;
  topikPembelajaran: string;
  lingkunganBelajar: string;
  pemanfaatanDigital: string;
  kegiatanPerPertemuan: MeetingActivity[];
  asesmenPerTP: AssessmentDetail[]; // New field for detailed assessment
}

export interface RubricItem {
  kriteria: string;
  berkembang: string;
  cakap: string;
  mahir: string;
}

export interface AssessmentDetail {
  tp: string;
  teknikFormatif: string;
  teknikSumatif: string;
  instrumen: string[]; // Minimal 5 items
  rubrik: RubricItem[];
}

export interface MeetingActivity {
  pertemuanKe: number;
  model: string;
  sintaks: string[];
  kegiatanAwal: {
    apersepsi: string;
    motivasi: string;
    orientasi: string;
  };
  kegiatanInti: {
    memahami: string;
    mengaplikasi: string;
    merefleksi: string;
  };
  kegiatanPenutup: string;
  asesmen: {
    awal: string;
    proses: string;
    akhir: string;
  }
}

export const PEDAGOGY_MODELS = [
  "Inkuiri Learning",
  "Discovery Learning",
  "Project Base Learning",
  "Problem Solving",
  "Problem Base Learning",
  "Game Based Learning",
  "Station Learning"
];

export const DIMENSI_PROFIL = [
  "Keimanan & Ketakwaan",
  "Kewargaan",
  "Penalaran Kritis",
  "Kreativitas",
  "Kolaborasi",
  "Kemandirian",
  "Kesehatan",
  "Komunikasi"
];

export const PANCA_CINTA = [
  "Cinta Allah dan Rasul-Nya",
  "Cinta Ilmu",
  "Cinta Diri dan Sesama",
  "Cinta Lingkungan",
  "Cinta Tanah Air"
];

export const SINTAKS_MAP: Record<string, string[]> = {
  "Inkuiri Learning": ["Orientasi", "Merumuskan Masalah", "Merumuskan Hipotesis", "Mengumpulkan Data", "Menguji Hipotesis", "Merumuskan Kesimpulan"],
  "Discovery Learning": ["Pemberian Rangsangan", "Identifikasi Masalah", "Pengumpulan Data", "Pengolahan Data", "Pembuktian", "Menarik Kesimpulan"],
  "Project Base Learning": ["Pertanyaan Mendasar", "Desain Perencanaan Proyek", "Menyusun Jadwal", "Monitor Peserta Didik", "Menguji Hasil", "Evaluasi Pengalaman"],
  "Problem Solving": ["Memahami Masalah", "Merencanakan Penyelesaian", "Menyelesaikan Masalah", "Memeriksa Kembali"],
  "Problem Base Learning": ["Orientasi Masalah", "Mengorganisasi Belajar", "Membimbing Penyelidikan", "Mengembangkan Hasil", "Menganalisis & Evaluasi"],
  "Game Based Learning": ["Memilih Game", "Penjelasan Aturan", "Bermain Game", "Debriefing/Refleksi"],
  "Station Learning": ["Rotasi Stasiun", "Eksplorasi Mandiri", "Diskusi Kelompok", "Presentasi Hasil"]
};

export interface ValidationResult {
  isValid: boolean;
  status: 'VALID' | 'REVISI TERBATAS' | 'TIDAK SAH';
  summary: {
    strength: string[];
    weakness: string[];
    attention: string[];
  };
  components: {
    name: string;
    status: 'OK' | 'WARNING' | 'MISSING';
    note: string;
  }[];
  // Gemini Intelligence Analysis
  aiAnalysis?: {
    qualityScore: number; // 0-100
    deepLearningCheck: string;
    studentCenteredCheck: string;
    improvementSuggestions: string;
  };
}
