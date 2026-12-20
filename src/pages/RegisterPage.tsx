import { Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { FormField } from '../components/FormField'
import { useAuth } from '../context/auth'
import { laundryServices } from '../data/services'

interface RegisterErrors {
  name?: string
  email?: string
  phone?: string
  password?: string
  form?: string
}

// S-02 — Registrasi pelanggan.
export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const selectedService = laundryServices.find(
    (service) => service.id === searchParams.get('layanan'),
  )

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [showPassword, setShowPassword] = useState(false)

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }))
  }

  function validate(): RegisterErrors {
    const nextErrors: RegisterErrors = {}
    const phoneDigits = form.phone.replace(/\D/g, '')

    if (form.name.trim().length < 3) nextErrors.name = 'Nama lengkap minimal 3 karakter.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Masukkan alamat email yang valid.'
    }
    if (!/^(08|628)\d{8,12}$/.test(phoneDigits)) {
      nextErrors.phone = 'Masukkan nomor telepon Indonesia yang valid, contoh 081234567890.'
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Kata sandi minimal 6 karakter.'
    }

    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const result = register(form)
    if (!result.success) {
      setErrors({ form: result.message })
      return
    }

    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthShell
      title="Daftar Akun"
      subtitle="Buat akun untuk mulai menggunakan layanan Pury Laundry."
    >
      {selectedService && (
        <p className="mb-5 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-bold text-brand-800">
          Layanan pilihanmu: {selectedService.name}. Selesaikan pendaftaran untuk melanjutkan.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <FormField
          label="Nama Lengkap"
          name="name"
          autoComplete="name"
          placeholder="Contoh: Nadia Putri"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          error={errors.name}
          icon={<User className="size-5" aria-hidden="true" />}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Contoh: nadia@email.com"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          error={errors.email}
          icon={<Mail className="size-5" aria-hidden="true" />}
        />
        <FormField
          label="Nomor Telepon"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="Contoh: 081234567890"
          value={form.phone}
          onChange={(event) => updateField('phone', event.target.value)}
          error={errors.phone}
          icon={<Phone className="size-5" aria-hidden="true" />}
        />
        <FormField
          label="Kata Sandi"
          name="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Minimal 6 karakter"
          value={form.password}
          onChange={(event) => updateField('password', event.target.value)}
          error={errors.password}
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

        {errors.form && (
          <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
            {errors.form}
          </p>
        )}

        <button
          type="submit"
          className="mt-1 rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Daftar
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        Sudah punya akun?{' '}
        <Link to="/login" className="font-extrabold text-brand-700 hover:text-brand-800">
          Login
        </Link>
      </p>
    </AuthShell>
  )
}
