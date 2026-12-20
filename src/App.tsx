import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { DashboardPage } from './pages/DashboardPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

// Peta route aplikasi.
// S-01 sampai S-04 sudah terisi; S-05 sampai S-09 menyusul bertahap.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>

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
