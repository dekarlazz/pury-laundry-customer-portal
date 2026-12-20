import { ArrowLeft, Hammer } from 'lucide-react'
import { Link } from 'react-router-dom'

interface ComingSoonPageProps {
  title: string
  stage: string
  description: string
}

// Placeholder sementara. Setiap route sudah disiapkan sejak scaffold,
// lalu isinya diganti halaman sungguhan pada tahap masing-masing.
export function ComingSoonPage({ title, stage, description }: ComingSoonPageProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-[2rem] border border-brand-100 bg-white p-6 text-center shadow-[0_18px_50px_rgba(18,60,74,0.07)] sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-3xl bg-brand-50 text-brand-700">
          <Hammer className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-extrabold tracking-widest text-brand-700 uppercase">{stage}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">{title}</h1>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink-500">{description}</p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-extrabold text-white transition hover:bg-brand-700"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  )
}
