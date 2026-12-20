import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { FormField } from '../components/FormField'
import { useAuth } from '../context/auth'

// S-03 — Login pelanggan.
// Pesan kesalahan hanya muncul setelah pengguna mencoba masuk dan gagal.
export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo =
    typeof location.state === 'object' &&
    location.state !== null &&
    'from' in location.state &&
    typeof location.state.from === 'string'
      ? location.state.from
      : '/dashboard'

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!identifier.trim() || !password) {
      setError('Email/nomor telepon dan kata sandi wajib diisi.')
      return
    }

    if (!login(identifier, password)) {
      setError('Email atau kata sandi salah. Periksa kembali lalu coba lagi.')
      return
    }

    navigate(redirectTo, { replace: true })
  }

  return (
    <AuthShell
      title="Selamat Datang Kembali"
      subtitle="Masuk ke Pury Laundry untuk melihat pesanan dan membuat pesanan baru."
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <FormField
          label="Email atau No. Telepon"
          name="identifier"
          autoComplete="username"
          placeholder="Contoh: nadia@email.com"
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value)
            setError('')
          }}
          icon={<Mail className="size-5" aria-hidden="true" />}
        />
        <FormField
          label="Kata Sandi"
          name="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Masukkan kata sandi"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setError('')
          }}
          icon={<Lock className="size-5" aria-hidden="true" />}
          action={
            <button
              type="button"
              onClick={() => setShowPassword((show) => !show)}
              className="grid size-9 shrink-0 place-items-center rounded-xl text-ink-500 transition hover:bg-brand-50 hover:text-brand-700"
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          }
        />

        {error && (
          <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-1 rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Login
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        Belum punya akun?{' '}
        <Link to="/register" className="font-extrabold text-brand-700 hover:text-brand-800">
          Daftar
        </Link>
      </p>
    </AuthShell>
  )
}
