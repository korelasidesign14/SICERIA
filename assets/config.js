// ============================================================
// KONFIGURASI SI CERIA P2P 2026
// ============================================================
// 1. Buat project gratis di https://supabase.com
// 2. Buka Project Settings > API, salin "Project URL" dan "anon public key"
// 3. Tempel di bawah ini
// ============================================================
const SUPABASE_URL = "https://tuzdldobwxaojizpqbai.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1emRsZG9id3hhb2ppenBxYmFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NzQ3MzMsImV4cCI6MjEwMzQ1MDczM30.HqbWlgnz0kmaRiy8jx3biEVJ68oqNkUwca1U4bPisNA";

const TAHUN_AKTIF = 2026;

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

// Definisi program & indikator, mengikuti struktur SI CERIA P2P.
// tipe: "persentase" -> capaian = numerator / denominator * 100
// tipe: "jumlah"      -> nilai mentah (mis. jumlah kasus), tanpa denominator
const PROGRAMS = {
  hiv: {
    label: "HIV",
    warna: "#c0392b",
    indikator: [
      { key: "tes_hiv",   label: "Capaian Tes HIV",     tipe: "persentase" },
      { key: "mulai_art", label: "Capaian Mulai ART",   tipe: "persentase" },
      { key: "positif",   label: "Jumlah HIV Positif",  tipe: "jumlah" }
    ]
  },
  tbc: {
    label: "TBC",
    warna: "#2456a6",
    indikator: [
      { key: "terduga",  label: "Capaian Terduga TBC",  tipe: "persentase" },
      { key: "penemuan", label: "Capaian Penemuan TBC", tipe: "persentase" },
      { key: "tsr",      label: "Capaian TSR TBC",      tipe: "persentase" }
    ]
  },
  dm: {
    label: "Diabetes Mellitus",
    warna: "#b8860b",
    indikator: [
      { key: "pelayanan", label: "Capaian Pelayanan Penderita DM", tipe: "persentase" }
    ]
  },
  hipertensi: {
    label: "Hipertensi",
    warna: "#6a4c93",
    indikator: [
      { key: "pelayanan", label: "Capaian Pelayanan Penderita Hipertensi", tipe: "persentase" }
    ]
  },
  usia_produktif: {
    label: "Usia Produktif",
    warna: "#1f8a70",
    indikator: [
      { key: "pelayanan", label: "Capaian Pelayanan Usia Produktif", tipe: "persentase" }
    ]
  },
  keswa: {
    label: "Kesehatan Jiwa (ODGJ Berat)",
    warna: "#4a4e69",
    indikator: [
      { key: "penemuan", label: "Capaian Penemuan ODGJ Berat", tipe: "persentase" }
    ]
  }
};
