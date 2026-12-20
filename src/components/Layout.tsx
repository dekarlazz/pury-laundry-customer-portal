import { History, Home, LayoutDashboard, LogOut, Menu, Plus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth'
import { Logo } from './Logo'

const bottomNavItems = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/history', label: 'Riwayat', icon: History, end: false },
  { to: '/orders/new', label: 'Pesanan Baru', icon: Plus, end: false },
]

// Layout adalah rangka yang selalu tampil: header, isi halaman, footer,
// dan navigasi bawah khusus layar kecil. <Outlet /> diganti oleh halaman aktif.
export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen bg-mist-50 pb-24 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-brand-100/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-7 text-sm font-bold text-ink-700 md:flex" aria-label="Navigasi utama">
            <Link className="transition hover:text-brand-700" to="/">
              Beranda
            </Link>
            <a className="transition hover:text-brand-700" href="/#layanan">
              Layanan
            </a>
            <a className="transition hover:text-brand-700" href="/#cara-kerja">
              Cara Kerja
            </a>
            <Link className="transition hover:text-brand-700" to="/history">
              Riwayat
            </Link>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold text-brand-700 transition hover:bg-brand-50"
                >
                  <LayoutDashboard className="size-4" aria-hidden="true" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-extrabold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full px-4 py-2 text-sm font-extrabold text-brand-700 transition hover:bg-brand-50"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-brand-600 px-4 py-2 text-sm font-extrabold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-2xl text-ink-900 transition hover:bg-brand-50 md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-brand-100 bg-white px-4 py-3 md:hidden" aria-label="Menu seluler">
            <div className="grid gap-1 text-sm font-bold text-ink-700">
              {user ? (
                <>
                  <Link className="rounded-2xl px-3 py-2.5 hover:bg-brand-50" to="/dashboard" onClick={() => setMenuOpen(false)}>
                    Dashboard {user.name.split(' ')[0]}
                  </Link>
                  <button
                    type="button"
                    className="rounded-2xl px-3 py-2.5 text-left hover:bg-brand-50"
                    onClick={handleLogout}
                  >
                    Keluar
                  </button>
                </>
              ) : (
                <>
                  <Link className="rounded-2xl px-3 py-2.5 hover:bg-brand-50" to="/login" onClick={() => setMenuOpen(false)}>
                    Masuk
                  </Link>
                  <Link className="rounded-2xl px-3 py-2.5 hover:bg-brand-50" to="/register" onClick={() => setMenuOpen(false)}>
                    Daftar akun
                  </Link>
                </>
              )}
              <a className="rounded-2xl px-3 py-2.5 hover:bg-brand-50" href="/#layanan" onClick={() => setMenuOpen(false)}>
                Lihat layanan
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="hidden border-t border-brand-100 bg-white md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm text-ink-500 lg:px-8">
          <p>© 2026 Pury Laundry.</p>
          <p>Antar-jemput gratis untuk semua layanan.</p>
        </div>
      </footer>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-white/95 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
        aria-label="Navigasi bawah"
      >
        <div className="mx-auto grid max-w-md grid-cols-3">
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] font-extrabold transition ${
                    isActive ? 'text-brand-700' : 'text-ink-500 hover:text-brand-700'
                  }`
                }
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
