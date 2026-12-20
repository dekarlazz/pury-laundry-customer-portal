# Pury Laundry — Customer Portal

Customer Portal Pury Laundry adalah aplikasi web demo untuk pelanggan laundry. Pelanggan dapat melihat layanan, membuat pesanan, menjadwalkan antar-jemput, melakukan pembayaran, melihat riwayat, dan melacak status cucian dalam satu portal.

![Beranda Customer Portal Pury Laundry](assets/screenshots/beranda.png)

## Demo

Project ini siap di-deploy ke Vercel dari repository GitHub. Link demo publik akan ditambahkan setelah deployment selesai.

### Akun Demo

```text
Email: nadia@email.com
Kata sandi: laundry123
```

Akun demo hanya digunakan untuk presentasi dan tidak terhubung ke server autentikasi sungguhan. Pengunjung juga dapat mendaftarkan akun baru; akun tersebut hanya tersimpan di `localStorage` browser masing-masing.

## Tampilan Aplikasi

| Dashboard | Pesanan Baru |
| --- | --- |
| ![Dashboard pelanggan](assets/screenshots/dashboard.png) | ![Formulir pesanan baru](assets/screenshots/pesanan-baru.png) |

| Pembayaran | Pelacakan Pesanan |
| --- | --- |
| ![Halaman pembayaran](assets/screenshots/pembayaran.png) | ![Detail dan pelacakan pesanan](assets/screenshots/pelacakan.png) |

| Riwayat Pesanan | Tampilan Seluler |
| --- | --- |
| ![Riwayat pesanan](assets/screenshots/riwayat.png) | ![Dashboard pada layar seluler](assets/screenshots/dashboard-mobile.png) |

## Fitur

- Beranda responsif dengan informasi layanan Reguler, Express, dan Cuci Saja
- Registrasi pelanggan dengan validasi nama, email, nomor telepon, dan kata sandi
- Login dummy menggunakan akun demo atau akun yang baru didaftarkan
- Sesi pengguna yang tersimpan di `localStorage`
- Dashboard pelanggan dengan pesanan aktif dan daftar layanan & tarif
- Formulir pesanan dengan pilihan layanan, estimasi berat, jadwal, alamat, dan catatan
- Perhitungan estimasi biaya secara langsung dari tarif layanan dan berat
- Ringkasan pesanan sebelum konfirmasi
- Pesanan baru tersimpan di `localStorage` dan tampil sebagai pesanan aktif di Dashboard
- Pembayaran dummy melalui QRIS, transfer bank, e-wallet, atau tunai dengan unggah bukti
- Riwayat pesanan dengan filter semua, aktif, dan selesai
- Detail pesanan dengan timeline pelacakan dari pesanan diterima sampai diterima pelanggan
- Pembatalan pesanan sebelum penjemputan; tombol nonaktif setelah cucian dijemput
- Proteksi route Dashboard dan pemesanan agar hanya bisa dibuka setelah login
- Header, menu seluler, dan navigasi bawah yang menyesuaikan status login

## Alur Demo yang Disarankan

1. Masuk menggunakan akun demo Nadia.
2. Buka Dashboard dan lihat pesanan aktif `PL-20261219-001`.
3. Buat pesanan baru, periksa ringkasannya, lalu konfirmasi.
4. Buka Riwayat untuk melihat pesanan aktif dan pesanan yang sudah selesai.
5. Buka detail pesanan untuk melihat timeline pelacakan.
6. Bayar pesanan Nadia sebesar Rp22.800 dan unggah bukti pembayaran dummy.
7. Status pembayaran berubah menjadi **Menunggu verifikasi**.

## Teknologi

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Plus Jakarta Sans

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
assets/
└── screenshots/   # Screenshot aplikasi asli untuk README
public/            # Favicon dan gambar pratinjau tautan
src/
├── components/    # Komponen tampilan yang dipakai berulang
├── context/       # State bersama, misalnya pengguna yang sedang masuk
├── data/          # Data dummy layanan, akun demo, dan pesanan
├── lib/           # Fungsi bantuan, format, dan penyimpanan pesanan
├── pages/         # Halaman berdasarkan route
├── types/         # Definisi tipe TypeScript
├── App.tsx        # Peta route aplikasi
├── index.css      # Tailwind dan design token
└── main.tsx       # Titik masuk aplikasi
vercel.json        # Konfigurasi routing SPA untuk deployment Vercel
```

## Batasan Demo

Project ini merupakan demo portofolio dan tugas kuliah dengan lingkup **Customer Portal**. Data pelanggan, pesanan, dan pembayaran adalah data dummy yang disimpan di browser, bukan data transaksi asli.

Verifikasi pembayaran dan perubahan status menjadi **Lunas** dilakukan melalui sistem admin. Sistem admin tersebut berada di luar lingkup Customer Portal ini, sehingga setelah pelanggan mengunggah bukti pembayaran, statusnya berhenti di **Menunggu verifikasi**.

Pengembangan berikutnya dapat menggunakan backend seperti Firebase atau Supabase untuk autentikasi sungguhan, penyimpanan pesanan terpusat, unggah bukti pembayaran, panel admin, dan notifikasi pelanggan.
