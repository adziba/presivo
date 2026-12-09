// ============================================================================
// KONFIGURASI WHITE-LABEL PRESIVO ENTERPRISE (GITHUB PAGES)
// ============================================================================

const PRESIVO_CONFIG = {
  // 1. URL Web App Google Apps Script Anda
  API_URL: "https://script.google.com/macros/s/AKfycbyD0cjvZ1h-KaTfMBt2qI4z1Mp7SFqqcoG4_dvlkomm7RqHMS0avLMfhwl5y-jU8iPgmg/exec",

  // 2. Kunci Keamanan (Harus sama persis dengan API_SECRET_KEY di Code.gs)
  API_KEY: "PRESIVO_PRO_2026_KEY",

  // 3. Identitas Instansi / Sekolah (Default sebelum data dari server dimuat)
  APP_NAME: "PRESIVO",
  INSTANSI_NAMA: "MTs Muhammadiyah Batang",
  LOGO_URL: "https://lh3.googleusercontent.com/d/1cZ8rY5B5Mdh_XPT4ymBtOesPXXu15ZiW=s220",
  WHATSAPP_ADMIN: "6285882416089",

  // 4. Koordinat Default Peta (Akan otomatis diperbarui dari pengaturan database)
  DEFAULT_LAT: -6.9022,
  DEFAULT_LNG: 109.7337,
  DEFAULT_RADIUS: 150
};

// Helper Komunikasi API ke Google Apps Script (Menghindari masalah CORS Preflight)
async function callPresivoAPI(payload) {
  payload.apiKey = PRESIVO_CONFIG.API_KEY;
  const response = await fetch(PRESIVO_CONFIG.API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error("Koneksi jaringan ke server bermasalah.");
  return await response.json();
}
