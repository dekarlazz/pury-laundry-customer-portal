import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { DashboardPage } from './pages/DashboardPage'
import { HistoryPage } from './pages/HistoryPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { NewOrderPage } from './pages/NewOrderPage'
import { OrderConfirmPage } from './pages/OrderConfirmPage'
import { OrderDetailPage } from './pages/OrderDetailPage'
import { PaymentPage } from './pages/PaymentPage'
import { RegisterPage } from './pages/RegisterPage'

// Peta route aplikasi.
// S-01 sampai S-09 sudah terisi; tahap berikutnya penyempurnaan dan deployment.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="orders/new" element={<NewOrderPage />} />
          <Route path="orders/confirm" element={<OrderConfirmPage />} />
          <Route path="payment/:orderId" element={<PaymentPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="orders/:orderId" element={<OrderDetailPage />} />
        </Route>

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
