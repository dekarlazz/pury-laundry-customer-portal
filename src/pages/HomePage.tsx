import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  PackageCheck,
  Scale,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/auth'
import { LaundryIllustration } from '../components/LaundryIllustration'
import { ServiceCard } from '../components/ServiceCard'
import { laundryServices } from '../data/services'

const steps = [
  {
    icon: CalendarClock,
    title: 'Pesan & jadwalkan',
    description: 'Pilih layanan, perkiraan berat, lalu tentukan waktu penjemputan.',
  },
  {
    icon: Scale,
    title: 'Kami jemput & timbang',
    description: 'Berat akhir ditimbang secara transparan setelah cucian diterima.',
  },
  {
    icon: PackageCheck,
    title: 'Bayar & terima bersih',
    description: 'Lacak status cucian sampai selesai dan diantar kembali kepadamu.',
  },
]

// S-01 — Beranda & Informasi Layanan.
export function HomePage() {
  const { user } = useAuth()

  return (
    <>
      <section className="overflow-hidden bg-linear-to-b from-brand-100 via-brand-50 to-mist-50">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-16 lg:pb-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold tracking-wide text-brand-700 uppercase shadow-sm">
              <Sparkles className="size-4" aria-hidden="true" />
              Antar-jemput gratis
            </p>

            <h1 className="mt-5 max-w-xl text-4xl leading-[1.08] font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Pakaian Bersih, Hidup Lebih Nyaman
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-700 sm:text-lg">
              Layanan laundry profesional dengan antar-jemput gratis. Pesan dari rumah,
              pantau prosesnya, dan terima cucian bersih tanpa ribet.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to={user ? '/orders/new' : '/register'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Buat Pesanan
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a
                href="#layanan"
                className="inline-flex items-center justify-center rounded-full border border-brand-200 bg-white px-6 py-3.5 font-extrabold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
              >
                Lihat Layanan
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-ink-700">
              <li className="flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-brand-600" aria-hidden="true" />
                Tanpa minimal berat
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-brand-600" aria-hidden="true" />
                Harga transparan
              </li>
            </ul>
          </div>

          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-white/45 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <LaundryIllustration />
            </div>
          </div>
        </div>
      </section>

      <section id="layanan" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">Layanan Kami</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
            Pilih layanan sesuai kebutuhanmu
          </h2>
          <p className="mt-3 leading-relaxed text-ink-500">
            Semua layanan sudah termasuk antar-jemput gratis. Biaya akhir mengikuti berat
            timbangan setelah cucian diterima.
          </p>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {laundryServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 rounded-3xl bg-linear-to-r from-brand-700 to-brand-500 p-5 text-white shadow-lg shadow-brand-600/20 sm:p-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15">
            <Truck className="size-7" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-extrabold">Antar-jemput gratis untuk semua layanan</h3>
            <p className="mt-1 text-sm leading-relaxed text-brand-50">
              Kamu cukup siapkan cucian di alamat penjemputan. Kurir kami yang datang.
            </p>
          </div>
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">Cara Kerja</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
            Tiga langkah, cucian beres
          </h2>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <article key={step.title} className="rounded-3xl border border-brand-100 bg-mist-50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-extrabold text-brand-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 font-extrabold text-ink-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
