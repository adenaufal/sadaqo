<div align="center">
  <img width="1200" height="475" alt="Sadaqo Banner" src="./sadaqo-banner.png" />

  <h1>Sadaqo</h1>
  <p><strong>Platform pengelolaan zakat & donasi untuk masjid dan komunitas Muslim Indonesia</strong></p>

  <p>
    Buat kampanye fundraising Ramadhan dalam hitungan menit.<br/>
    Transparan, real-time, dan langsung siap dibagikan ke jamaah.
  </p>

  <br/>

  [![Live App](https://img.shields.io/badge/Coba%20Sekarang-Sadaqo-10b981?style=for-the-badge)](https://amanahflow.vercel.app)
  [![Kalkulator Zakat](https://img.shields.io/badge/Kalkulator-Zakat-059669?style=for-the-badge)](https://amanahflow.vercel.app/kalkulator-zakat)

</div>

---

## Apa itu Sadaqo?

Sadaqo adalah platform digital yang memudahkan pengurus masjid dan komunitas Muslim untuk mengelola kampanye zakat dan donasi secara **transparan** dan **profesional** — tanpa perlu keahlian teknis apapun.

Dari kalkulator zakat bawaan, halaman kampanye siap bagikan, hingga laporan real-time — semuanya ada di satu tempat.

---

## Fitur Utama

### 🕌 Buat Kampanye dalam Hitungan Menit
Buat kampanye **Zakat Fitrah, Zakat Mal, Infaq, Sedekah, Wakaf**, atau **Qurban**. Dapatkan halaman kampanye yang langsung bisa dibagikan ke jamaah via WhatsApp.
Deskripsi ditulis dengan editor Markdown, kampanye bisa diberi gambar sampul (maks. 5 MB), dan kampanye bisa diubah atau dihapus dari dashboard.

### 🧮 Kalkulator Zakat Terintegrasi
Kalkulator **Zakat Fitrah, Zakat Mal, dan Zakat Profesi** yang akurat. Donatur langsung tahu berapa kewajiban zakatnya dan bisa langsung bayar di halaman yang sama.

### 📊 Dashboard Real-time
Pantau progres kampanye, jumlah donatur, dan total terkumpul secara langsung. Data terupdate otomatis setiap ada donasi masuk.

### 👥 Database Donatur (Muzakki)
Kelola data donatur secara otomatis. Lihat riwayat donasi, total kontribusi, dan kirim bukti zakat digital dengan mudah.

### 🔍 Transparansi Penuh
Setiap kampanye memiliki **halaman transparansi publik**. Siapa saja bisa melihat progres dan daftar donatur — membangun kepercayaan jamaah.

### 📱 Bagikan via WhatsApp
Satu klik untuk menyebarkan kampanye ke seluruh jamaah masjid. Pesan sudah diformat rapi dan siap kirim.

---

## Cara Kerja

```
1. Daftar Gratis         →  Buat akun masjid/komunitas Anda dalam 30 detik
2. Buat Kampanye         →  Pilih jenis donasi, tentukan target, kampanye langsung jadi
3. Bagikan ke Jamaah     →  Share link kampanye via WhatsApp atau media sosial
4. Terima Donasi         →  Donatur bayar via Mayar (semua metode pembayaran didukung)
5. Pantau Real-time      →  Lihat progres & kelola donatur dari dashboard Anda
```

---

## Untuk Siapa?

| Pengguna | Kegunaan |
|---|---|
| **Pengurus Masjid** | Kelola kampanye zakat fitrah & infaq Ramadhan |
| **Panitia Qurban** | Buka donasi qurban dengan target dan progres transparan |
| **Komunitas Muslim** | Galang dana sedekah dan wakaf untuk kegiatan sosial |
| **Donatur / Muzakki** | Hitung zakat dan bayar langsung tanpa ribet |

---

## Jenis Donasi yang Didukung

- Zakat Fitrah
- Zakat Mal
- Zakat Profesi
- Infaq
- Sedekah
- Wakaf
- Qurban
- Dana Umum

---

## Pembayaran

Sadaqo didukung oleh **[Mayar](https://mayar.id)** — platform pembayaran terpercaya yang mendukung semua metode populer Indonesia:

> Transfer Bank · QRIS · GoPay · OVO · Dana · ShopeePay · Kartu Kredit · dan lainnya

---

## Mulai Sekarang

Tidak perlu kartu kredit. Tidak perlu keahlian teknis. **Gratis.**

**[→ Daftar & Buat Kampanye Pertama Anda](https://amanahflow.vercel.app/register)**

---

## Menjalankan Lokal

Butuh Node.js 18+, pnpm (atau npm), project [Supabase](https://supabase.com), dan akun [Mayar](https://mayar.id). Langkah lengkap ada di [SETUP.md](./SETUP.md).

```bash
pnpm install                 # atau npm install
cp .env.example .env.local   # lalu isi nilainya
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # mode produksi
pnpm lint
```

| Variabel | Kegunaan |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Koneksi Supabase: auth, database, realtime, dan storage |
| `SUPABASE_SERVICE_ROLE_KEY` | Hanya dipakai webhook Mayar, yang sekarang dimatikan (lihat di bawah) |
| `MAYAR_API_BASE_URL`, `MAYAR_API_KEY` | API Mayar (sandbox `https://api.mayar.club/hl/v1`, produksi `https://api.mayar.id/hl/v1`) |
| `NEXT_PUBLIC_APP_URL` | URL aplikasi untuk link kampanye dan redirect pembayaran |

`GEMINI_API_KEY` dan `APP_URL` di `.env.example` tidak dipakai kode.

Folder `supabase/` (migration, seed, template email) sudah tidak ada di repo ini: folder itu masuk `.gitignore` dan hanya disimpan lokal. Jadi langkah migration dan template email di SETUP.md butuh salinan lokal folder itu. Selain itu, buat bucket storage publik `campaign-covers` untuk gambar sampul kampanye.

**Webhook Mayar dimatikan.** `/api/webhooks/mayar` sekarang selalu membalas `410 Gone`. Versi sebelumnya menandai donasi `paid` memakai service-role key tanpa memastikan request benar-benar datang dari Mayar, jadi siapa pun bisa memalsukan pembayaran. Selama webhook mati, status donasi tidak berubah otomatis dan total kampanye tidak bertambah. Kode lamanya ada di riwayat git (commit `37938b2`). Hidupkan lagi hanya bersama pengecekan asal request, lalu arahkan webhook Mayar ke `/api/webhooks/mayar`.

---

<div align="center">
  <sub>Dibuat dengan ❤️ untuk kemudahan umat — <em>Semoga menjadi amal jariyah bagi kita semua</em></sub>
</div>
