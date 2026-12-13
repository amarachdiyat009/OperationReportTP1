// =====================================================================
// PENGATURAN KONEKSI SUPABASE — satu-satunya file yang perlu Anda ubah.
// Ambil nilainya di Supabase: Project Settings > API (atau Data API / API Keys).
//   SUPABASE_URL      -> "Project URL", contoh: https://abcdefgh.supabase.co
//   SUPABASE_ANON_KEY -> key "anon" / "publishable" (BUKAN "service_role" / "secret")
// Anon key memang aman berada di sini: data tetap dilindungi login + Row Level Security.
// =====================================================================
window.TP1_CONFIG = {
  SUPABASE_URL: 'https://uxzkjqxgrooadixmpzzu.supabase.co/rest/v1/',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4emtqcXhncm9vYWRpeG1wenp1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNjUyMzYsImV4cCI6MjExMjc0MTIzNn0.z-qpElc7Ob_aIW03t2OdzMcRjl2S41ilYq8y7Q9LZCA'
};
