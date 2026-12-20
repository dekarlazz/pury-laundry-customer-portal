# Pury Laundry — Customer Portal

Customer Portal Pury Laundry adalah aplikasi web demo yang membantu pelanggan melihat layanan laundry, membuat pesanan, menjadwalkan antar-jemput, melakukan pembayaran, dan melacak status cucian.

![Rancangan antarmuka Customer Portal Pury Laundry](assets/ui-showcase.png)

## Status Pengembangan

Project ini dibangun bertahap berdasarkan rancangan 9 layar (S-01 sampai S-09).

- [x] **Tahap 1 — Scaffold + Beranda (S-01)**
- [ ] Tahap 2 — Registrasi, Login, dan Dashboard (S-02–S-04)
- [ ] Tahap 3 — Formulir dan Konfirmasi Pesanan (S-05–S-06)
- [ ] Tahap 4 — Pembayaran, Riwayat, dan Pelacakan (S-07–S-09)
- [ ] Tahap 5 — Penyempurnaan, dokumentasi, dan deployment

Route untuk halaman berikutnya sudah disiapkan dan sementara menampilkan halaman placeholder sesuai tahap pengembangannya.

## Fitur Tahap 1

- Beranda responsif untuk layar seluler dan desktop
- Informasi tiga layanan: Reguler, Express, dan Cuci Saja
- Harga dan estimasi pengerjaan yang berasal dari satu sumber data
- Penjelasan alur pemesanan dalam tiga langkah
- Header, menu seluler, dan navigasi bawah
- Routing untuk seluruh halaman Customer Portal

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
├── data/         # Data dummy, misalnya daftar layanan
├── lib/          # Fungsi bantuan, misalnya format Rupiah
├── pages/        # Halaman berdasarkan route
├── types/        # Definisi tipe TypeScript
├── App.tsx       # Peta route aplikasi
├── index.css     # Tailwind dan design token
└── main.tsx      # Titik masuk aplikasi
```

## Catatan Demo

Project ini merupakan demo portofolio dan tugas kuliah. Data pelanggan, pesanan, dan pembayaran yang akan digunakan pada tahap berikutnya adalah data dummy, bukan data transaksi asli.
