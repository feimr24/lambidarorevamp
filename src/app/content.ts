export const site = "https://sidemang.palembang.go.id";
export const login = site + "/lambidaro/login";
export const register = site + "/lambidaro/register-otp";
export const media = "/lambidaro-media/";
export const description =
  "LAMBIDARO melayani pengurusan KTP Elektronik, Kartu Keluarga, Akta Kelahiran, dan Akta Kematian Kota Palembang secara online dari mana saja.";
export const help =
  "https://api.whatsapp.com/send?phone=+62%20811-7873-8880&text=Halo%20Admin,%20Saya%20mau%20bertanya%20terkait%20aplikasi%20LAMBIDARO..";
export const address =
  "Ilir, Bukit Kecil, Jl. Nyoman Ratu No.1271, Sungai Pangeran, Palembang, Kota Palembang, Sumatera Selatan 30113";
export const stores = [
  [
    "Google Play",
    "google-play",
    "https://play.google.com/store/apps/details?hl=id&id=com.lambidaro_mobile",
  ],
  ["App Store", "app-store", "https://apps.apple.com/id/app/lambidaro/id6775689964"],
];
export const sections = [
  ["Layanan", "#layanan"],
  ["Cara Daftar", "#langkah"],
  ["Dokumen", "#persyaratan"],
  ["Bantuan", "#bantuan"],
];
export const steps = [
  [
    "Pilih layanan",
    "Pilih layanan sesuai dengan kebutuhan yang dimiliki. Contoh bila ingin membuat KTP, silahkan gunakan layanan pendaftaran penduduk.",
    "resident",
    "Pilihan dokumen pada layar Buat Dokumen",
    380,
    260,
  ],
  [
    "Isi formulir",
    "Isi data formulir dan upload berkas sesuai dengan kebutuhan yang ingin diajukan.",
    "attachments",
    "Bagian unggah dokumen dari formulir Kartu Keluarga",
    412,
    408,
  ],
  [
    "Berkas terkirim",
    "Berkas diproses oleh tim Disdukcapil kota Palembang. Tunggu proses selesai dan dapatkan notifikasi dari aplikasi Lambidaro.",
    "progress",
    "Riwayat pemrosesan pada detail berkas Akta Kelahiran",
    348,
    270,
  ],
] as const;
export const questions = [
  [
    "Apa itu aplikasi LAMBIDARO?",
    "LAMBIDARO (Layanan Administrasi Kependudukan Berbasis Pendaftaran Online) adalah aplikasi resmi Pemerintah Kota Palembang yang digunakan untuk mengajukan layanan administrasi kependudukan secara online, seperti pengurusan KTP, KK, Akta Kelahiran, Akta Kematian, dan layanan adminduk lainnya.",
  ],
  [
    "Apakah LAMBIDARO dapat digunakan secara mandiri?",
    "Ya. LAMBIDARO tersedia sebagai aplikasi mandiri. Masyarakat tetap mendapatkan layanan yang resmi, aman, dan terhubung antar sistem pemerintah.",
  ],
];
