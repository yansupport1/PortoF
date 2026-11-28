/* =====================================================================
   config.js — semua yang perlu diisi atau diubah ada di file ini.
   Simpan file, lalu muat ulang halaman. Tidak perlu menyentuh main.js.
   ===================================================================== */

/* Domain asli situs. Jika halaman dibuka dari alamat lain, muncul tombol "Buka situs asli". */
const SITE = { domain: "yannatz.my.id" };

/* ---------- KARYA: daftar website yang sudah dibuat ----------
   Tambah satu blok {...} untuk tiap website.
   cat   : kategori filter (mis. "Web", "Eksperimen", "Game")
   domain: alamat yang ditampilkan (tanpa https://)
   url   : tautan lengkap yang dibuka tombol "Buka website"
   Contoh blok baru (hapus tanda // di depannya lalu isi):
   // { name:"Nama website", cat:"Web", domain:"contoh.my.id", url:"https://contoh.my.id",
   //   desc:"Penjelasan singkat website ini.", tech:["HTML","CSS","JavaScript"] },
*/
const PROJECTS = [
  {
    name: "Portfolio Yan",
    cat: "Web",
    domain: "yannatz.my.id",
    url: "https://yannatz.my.id",
    desc: "Website portfolio pribadi ini: karya, sertifikat, kontak, dan beberapa interaksi kecil. Dibuat dengan HTML, CSS, dan JavaScript tanpa framework.",
    tech: ["HTML", "CSS", "JavaScript"]
  }
  {
  name: "AM Preset Finder ",
    cat: "Web",
    domain: "amfin.my.id",
    url: "https://amfin.my.id",
    desc: "Website Am Preset Finder: adalah web yang di rancang untuk mencari preset di tiktok dengan simple dan cepat.",
    tech: ["HTML", "CSS", "Ts"]
  }
];

/* ---------- SERTIFIKAT: tepat dua slot ---------- */
const CERTS = [
  { slot: "Sertifikat NASA", src: "assets/sertifikat-nasa.jpg",
    t: "Surat apresiasi NASA VDP", o: "NASA Vulnerability Disclosure Policy (VDP)", y: "2026" },
  { slot: "Penghargaan lainnya", src: "assets/penghargaan-detikcom.jpg",
    t: "Rewards penemu vulnerability bug", o: "detikcom", y: "" }
];

/* ---------- TENTANG ---------- */
const SKILLS   = ["Coding", "Pelaporan celah keamanan"];
const LEARNING = ["Coding", "Keamanan web"];
const FACTS = [
  "Nama saya Yan.",
  "Yan suka coding.",
  "Yan mengikuti tournament Epep.",
  "Makanan favorit Yan: nasi goreng.",
  "Makanan favorit Yan: mie ayam.",
  "Yan masih berstatus pelajar.",
  "Yan pernah melaporkan celah keamanan dan mendapat apresiasi dari NASA dan detikcom."
];

/* ---------- KONTAK ---------- */
const CONTACT = {
  email: "yansupport1@gmail.com",
  socials: [
    { label: "WhatsApp",         handle: "0896-4455-9099", icon: "message-circle", url: "https://wa.me/6289644559099" },
    { label: "Saluran WhatsApp", handle: "Ikuti saluran",  icon: "megaphone",      url: "https://whatsapp.com/channel/0029VbClbeZDJ6GujGMyQ53T" },
    { label: "Instagram",        handle: "@dshadowdev",    icon: "instagram",      url: "https://www.instagram.com/dshadowdev" },
    { label: "TikTok",           handle: "@yanzking1222",  icon: "music-2",        url: "https://www.tiktok.com/@yanzking1222" },
    { label: "Telegram",         handle: "@yanzking122",   icon: "send",           url: "https://t.me/yanzking122" },
    { label: "Bot auto order Telegram", handle: "@yannat_bot", icon: "bot",         url: "https://t.me/yannat_bot" }
  ]
};

/* ---------- DONASI ---------- */
const DONASI = {
  title: "Dukung Yan",
  text: "Kalau kamu suka karya saya, kamu bisa mendukung lewat QR ini. Klik gambar untuk memperbesar, lalu scan dengan aplikasi pembayaranmu.",
  note: "Periksa nama penerima di aplikasimu sebelum membayar.",
  src: "assets/donasi-qr.jpg",
  alt: "QR code donasi untuk Yan"
};
