import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'

interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
}

// Rangka bersama halaman Registrasi dan Login.
export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <section className="bg-gradient-to-b from-brand-100/80 via-mist-50 to-mist-50 px-4 py-8 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-700 transition hover:text-brand-800"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>

        <div className="mt-5 rounded-[2rem] border border-brand-100 bg-white p-6 shadow-[0_20px_55px_rgba(18,60,74,0.09)] sm:p-8">
          <div className="flex justify-center">
            <Logo />
          </div>
          <h1 className="mt-6 text-center text-2xl font-extrabold tracking-tight text-ink-900">
            {title}
          </h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-ink-500">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  )
}
