// =====================================================================
// PENGATURAN KONEKSI SUPABASE — satu-satunya file yang perlu Anda ubah.
// Ambil nilainya di Supabase: Project Settings > API (atau Data API / API Keys).
//   SUPABASE_URL      -> "Project URL", contoh: https://abcdefgh.supabase.co
//   SUPABASE_ANON_KEY -> key "anon" / "publishable" (BUKAN "service_role" / "secret")
// Anon key memang aman berada di sini: data tetap dilindungi login + Row Level Security.
// =====================================================================
window.TP1_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: ''
};
