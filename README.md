# Pury Laundry — Customer Portal

Customer Portal Pury Laundry adalah aplikasi web demo yang membantu pelanggan melihat layanan laundry, membuat pesanan, menjadwalkan antar-jemput, melakukan pembayaran, dan melacak status cucian.


## Status Pengembangan

Project ini dibangun bertahap berdasarkan rancangan 9 layar (S-01 sampai S-09).

- [x] **Tahap 1 — Scaffold + Beranda (S-01)**
- [x] **Tahap 2 — Registrasi, Login, dan Dashboard (S-02–S-04)**
- [x] **Tahap 3 — Formulir dan Konfirmasi Pesanan (S-05–S-06)**
- [x] **Tahap 4 — Pembayaran, Riwayat, dan Pelacakan (S-07–S-09)**
- [ ] Tahap 5 — Penyempurnaan, dokumentasi, dan deployment

Kesembilan layar utama sudah terhubung. Tahap berikutnya adalah penyempurnaan, screenshot aplikasi asli, dan deployment.

## Fitur yang Sudah Dibangun

- Beranda responsif untuk layar seluler dan desktop
- Informasi tiga layanan: Reguler, Express, dan Cuci Saja
- Harga dan estimasi pengerjaan yang berasal dari satu sumber data
- Registrasi pelanggan dengan validasi nama, email, nomor telepon, dan kata sandi
- Login dummy menggunakan akun demo atau akun yang baru didaftarkan
- Sesi pengguna yang tersimpan di `localStorage`
- Dashboard pelanggan dengan pesanan aktif dan daftar layanan & tarif
- Proteksi route Dashboard dan pemesanan agar hanya bisa dibuka setelah login
- Formulir pesanan dengan pilihan layanan, estimasi berat, jadwal, alamat, dan catatan
- Perhitungan estimasi biaya secara langsung dari tarif layanan dan berat
- Ringkasan pesanan sebelum konfirmasi
- Pesanan baru tersimpan di `localStorage` dan tampil sebagai pesanan aktif di Dashboard
- Pembayaran dummy melalui QRIS, transfer bank, e-wallet, atau tunai dengan unggah bukti
- Riwayat pesanan dengan filter semua, aktif, dan selesai
- Detail pesanan dengan timeline pelacakan dari diterima sampai diterima pelanggan
- Pembatalan pesanan sebelum penjemputan; tombol nonaktif setelah cucian dijemput
- Header, menu seluler, dan navigasi bawah yang menyesuaikan status login
- Routing untuk seluruh halaman Customer Portal

### Akun Demo

```text
Email: nadia@email.com
Kata sandi: laundry123
```

Akun demo hanya digunakan untuk presentasi dan tidak terhubung ke server autentikasi sungguhan.

## Teknologi

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

## Menjalankan Project

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal, biasanya `http://localhost:5173`.

Perintah lain:

```bash
npm run build
npm run lint
npm run preview
```

## Struktur Project

```text
src/
├── components/   # Komponen tampilan yang dipakai berulang
├── context/      # State bersama, misalnya pengguna yang sedang masuk
├── data/         # Data dummy layanan, akun demo, dan pesanan
├── lib/          # Fungsi bantuan, misalnya format Rupiah
├── pages/        # Halaman berdasarkan route
├── types/        # Definisi tipe TypeScript
├── App.tsx       # Peta route aplikasi
├── index.css     # Tailwind dan design token
└── main.tsx      # Titik masuk aplikasi
```

## Catatan Demo

Project ini merupakan demo portofolio dan tugas kuliah. Data pelanggan, pesanan, dan pembayaran yang akan digunakan pada tahap berikutnya adalah data dummy, bukan data transaksi asli.
