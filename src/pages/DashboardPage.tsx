import { CalendarClock, ChevronRight, LogOut, Plus, Shirt, WashingMachine, Zap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { useAuth } from '../context/auth'
import { laundryServices } from '../data/services'
import { formatRupiah, formatWeight } from '../lib/format'
import { readAllOrders } from '../lib/orders'
import type { ServiceId } from '../types/laundry'

const serviceIcons: Record<ServiceId, typeof Shirt> = {
  reguler: Shirt,
  express: Zap,
  'cuci-saja': WashingMachine,
}

// S-04 — Dashboard pelanggan.
// Dashboard menggabungkan pesanan dummy Nadia dan pesanan baru
// yang dibuat pengunjung lalu disimpan di localStorage.
export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  const firstName = user.name.split(' ')[0]
  const activeOrders = readAllOrders(user.id).filter(
    (order) => order.status !== 'diterima' && order.status !== 'dibatalkan',
  )

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <>
      <section className="bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="text-sm font-bold tracking-wide text-brand-100 uppercase">
                Dashboard Pelanggan
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Halo, {firstName}
              </h1>
              <p className="mt-2 text-brand-50">Mau laundry apa hari ini?</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-sm font-extrabold transition hover:bg-white/25"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Keluar
            </button>
          </div>

          <Link
            to="/orders/new"
            className="mt-7 flex items-center justify-between gap-4 rounded-3xl bg-white p-5 text-ink-900 shadow-xl shadow-brand-800/20 transition hover:-translate-y-0.5"
          >
            <span>
              <span className="flex items-center gap-2 text-lg font-extrabold">
                <Plus className="size-5 text-brand-700" aria-hidden="true" />
                Pesanan Baru
              </span>
              <span className="mt-1 block text-sm text-ink-500">
                Antar-jemput gratis, tanpa minimal berat
              </span>
            </span>
            <ChevronRight className="size-6 shrink-0 text-brand-700" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-14">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Pesanan Aktif</h2>

          {activeOrders.length > 0 ? (
            <div className="mt-5 grid gap-4">
              {activeOrders.map((order) => {
                const service = laundryServices.find((item) => item.id === order.serviceId)
                return (
                  <article
                    key={order.id}
                    className="rounded-3xl border border-brand-100 bg-white p-5 shadow-[0_12px_38px_rgba(18,60,74,0.06)]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-extrabold tracking-tight text-ink-900">{order.id}</p>
                        <p className="mt-1 text-sm text-ink-500">
                          {service?.name} · Estimasi {formatWeight(order.estimatedWeightKg)}
                        </p>
                      </div>
                      <StatusBadge status={order.status} />
                    </div>

                    <dl className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-mist-50 p-4 text-sm">
                      <div>
                        <dt className="font-bold text-ink-500">Estimasi biaya</dt>
                        <dd className="mt-1 font-extrabold text-ink-900">
                          {formatRupiah(order.estimatedTotal)}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold text-ink-500">Estimasi selesai</dt>
                        <dd className="mt-1 flex items-center gap-1.5 font-extrabold text-ink-900">
                          <CalendarClock className="size-4 text-brand-700" aria-hidden="true" />
                          {order.estimatedCompletionLabel}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/orders/${order.id}`}
                        className="inline-flex items-center gap-1 font-extrabold text-brand-700 transition hover:text-brand-800"
                      >
                        Lihat detail & lacak
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </Link>
                      {order.paymentStatus === 'belum-dibayar' && order.finalTotal && (
                        <Link
                          to={`/payment/${order.id}`}
                          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-brand-700"
                        >
                          Bayar Sekarang
                        </Link>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-3xl border border-dashed border-brand-200 bg-white p-6 text-center">
              <p className="font-extrabold text-ink-900">Belum ada pesanan aktif</p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
                Buat pesanan pertamamu dan statusnya akan muncul di sini.
              </p>
              <Link
                to="/orders/new"
                className="mt-5 inline-flex rounded-full bg-brand-600 px-5 py-3 font-extrabold text-white transition hover:bg-brand-700"
              >
                Buat Pesanan Baru
              </Link>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Layanan & Tarif</h2>
          <div className="mt-5 overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-[0_12px_38px_rgba(18,60,74,0.06)]">
            {laundryServices.map((service, index) => {
              const Icon = serviceIcons[service.id]
              return (
                <Link
                  key={service.id}
                  to={`/orders/new?layanan=${service.id}`}
                  className={`flex items-center gap-4 p-5 transition hover:bg-brand-50 ${
                    index > 0 ? 'border-t border-brand-100' : ''
                  }`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold text-ink-900">{service.name}</span>
                    <span className="block text-sm text-ink-500">
                      {formatRupiah(service.pricePerKg)}/kg · {service.durationLabel}
                    </span>
                  </span>
                  <ChevronRight className="size-5 text-ink-500" aria-hidden="true" />
                </Link>
              )
            })}
          </div>

          <p className="mt-4 rounded-2xl bg-brand-50 px-4 py-3 text-sm leading-relaxed font-semibold text-brand-800">
            Biaya akhir dihitung dari berat timbangan setelah cucian diterima, bukan hanya
            estimasi awal.
          </p>
        </div>
      </section>
    </>
  )
}
