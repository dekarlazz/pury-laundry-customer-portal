import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { HomePage } from './pages/HomePage'

// Peta route aplikasi. Tahap 1 baru mengisi Beranda (S-01).
// Route lain sudah disiapkan supaya struktur URL-nya jelas sejak awal.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route
          path="register"
          element={
            <ComingSoonPage
              title="Daftar Akun"
              stage="S-02 · Tahap 2"
              description="Formulir registrasi pelanggan akan dibangun pada tahap berikutnya."
            />
          }
        />
        <Route
          path="login"
          element={
            <ComingSoonPage
              title="Login"
              stage="S-03 · Tahap 2"
              description="Halaman masuk pelanggan akan dibangun pada tahap berikutnya."
            />
          }
        />
        <Route
          path="dashboard"
          element={
            <ComingSoonPage
              title="Dashboard Pelanggan"
              stage="S-04 · Tahap 2"
              description="Ringkasan pesanan aktif dan layanan akan tampil di sini."
            />
          }
        />
        <Route
          path="orders/new"
          element={
            <ComingSoonPage
              title="Formulir Pesanan Baru"
              stage="S-05 · Tahap 3"
              description="Pilihan layanan, estimasi berat, jadwal, dan alamat penjemputan akan dibangun di sini."
            />
          }
        />
        <Route
          path="orders/confirm"
          element={
            <ComingSoonPage
              title="Ringkasan & Konfirmasi"
              stage="S-06 · Tahap 3"
              description="Detail pesanan dan estimasi biaya akan diperiksa kembali di halaman ini."
            />
          }
        />
        <Route
          path="payment/:orderId"
          element={
            <ComingSoonPage
              title="Pembayaran"
              stage="S-07 · Tahap 4"
              description="Pilihan metode pembayaran dan unggah bukti pembayaran akan dibangun di sini."
            />
          }
        />
        <Route
          path="history"
          element={
            <ComingSoonPage
              title="Riwayat Pesanan"
              stage="S-08 · Tahap 4"
              description="Daftar pesanan aktif dan pesanan yang sudah selesai akan tampil di sini."
            />
          }
        />
        <Route
          path="orders/:orderId"
          element={
            <ComingSoonPage
              title="Detail & Pelacakan"
              stage="S-09 · Tahap 4"
              description="Status dan perkembangan cucian akan dilacak dari halaman ini."
            />
          }
        />
        <Route
          path="*"
          element={
            <ComingSoonPage
              title="Halaman Tidak Ditemukan"
              stage="404"
              description="Alamat yang kamu buka tidak tersedia di Customer Portal Pury Laundry."
            />
          }
        />
      </Route>
    </Routes>
  )
}
