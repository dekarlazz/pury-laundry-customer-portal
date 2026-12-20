import {
  ArrowLeft,
  CalendarDays,
  Check,
  CircleDollarSign,
  ClipboardCheck,
  MapPin,
  NotebookPen,
  PackageCheck,
  Scale,
  Shirt,
  Truck,
  WashingMachine,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PaymentBadge } from '../components/PaymentBadge'
import { StatusBadge } from '../components/StatusBadge'
import { useAuth } from '../context/auth'
import { orderStatusLabels } from '../data/demo'
import { formatRupiah, formatWeight } from '../lib/format'
import { findOrder, getService, updateOrder } from '../lib/orders'
import type { LaundryOrder, OrderStatus } from '../types/laundry'

const timeline: { status: Exclude<OrderStatus, 'dibatalkan'>; icon: typeof ClipboardCheck }[] = [
  { status: 'pesanan-diterima', icon: ClipboardCheck },
  { status: 'dijemput', icon: Truck },
  { status: 'ditimbang', icon: Scale },
  { status: 'sedang-diproses', icon: WashingMachine },
  { status: 'menunggu-pembayaran', icon: CircleDollarSign },
  { status: 'diantar', icon: Truck },
  { status: 'diterima', icon: PackageCheck },
]

// S-09 — Detail dan pelacakan pesanan.
export function OrderDetailPage() {
  const { user } = useAuth()
  const { orderId = '' } = useParams()
  const initialOrder = useMemo(
    () => (user ? findOrder(orderId, user.id) : null),
    [orderId, user],
  )
  const [order, setOrder] = useState<LaundryOrder | null>(initialOrder)
  const [confirmingCancel, setConfirmingCancel] = useState(false)

  if (!user) return null

  if (!order) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="rounded-[2rem] border border-dashed border-brand-200 bg-white p-6 text-center sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
            Pesanan tidak ditemukan
          </h1>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink-500">
            Kode pesanan ini tidak tersedia untuk akun yang sedang masuk.
          </p>
          <Link
            to="/history"
            className="mt-7 inline-flex rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition hover:bg-brand-700"
          >
            Lihat Riwayat Pesanan
          </Link>
        </div>
      </section>
    )
  }

  const service = getService(order.serviceId)
  const currentStep =
    order.status === 'dibatalkan'
      ? -1
      : timeline.findIndex((item) => item.status === order.status)
  const canCancel = order.status === 'pesanan-diterima'
  const canPay =
    order.paymentStatus === 'belum-dibayar' &&
    Boolean(order.finalTotal) &&
    order.status !== 'dibatalkan'

  function handleCancel() {
    if (!order || !canCancel) return
    setOrder(updateOrder({ ...order, status: 'dibatalkan' }))
    setConfirmingCancel(false)
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        to="/history"
        className="inline-flex items-center gap-2 font-extrabold text-brand-700 transition hover:text-brand-800"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
        Kembali ke Riwayat
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">
            S-09 · Detail & Pelacakan
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {order.id}
          </h1>
          <p className="mt-2 text-ink-500">
            {service.name} · Dibuat {order.createdAtLabel}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={order.status} />
          <PaymentBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="grid gap-6">
          <div className="rounded-[2rem] border border-brand-100 bg-white p-5 shadow-[0_12px_38px_rgba(18,60,74,0.06)] sm:p-7">
            <h2 className="text-lg font-extrabold text-ink-900">Perjalanan Cucian</h2>
            {order.status === 'dibatalkan' ? (
              <p className="mt-5 flex gap-3 rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-700">
                <XCircle className="size-5 shrink-0" aria-hidden="true" />
                Pesanan ini sudah dibatalkan sebelum penjemputan.
              </p>
            ) : (
              <ol className="mt-6 grid gap-0">
                {timeline.map((item, index) => {
                  const Icon = item.icon
                  const completed = index < currentStep
                  const active = index === currentStep
                  return (
                    <li key={item.status} className="relative flex gap-4 pb-6 last:pb-0">
                      {index < timeline.length - 1 && (
                        <span
                          className={`absolute top-11 left-5 h-[calc(100%-2.25rem)] w-0.5 ${
                            completed ? 'bg-brand-500' : 'bg-brand-100'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-full border-2 ${
                          completed || active
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-brand-100 bg-white text-ink-500'
                        }`}
                      >
                        {completed ? (
                          <Check className="size-5" aria-hidden="true" />
                        ) : (
                          <Icon className="size-5" aria-hidden="true" />
                        )}
                      </span>
                      <div className="pt-2">
                        <p
                          className={`font-extrabold ${
                            active ? 'text-brand-700' : 'text-ink-900'
                          }`}
                        >
                          {orderStatusLabels[item.status]}
                        </p>
                        <p className="mt-1 text-sm text-ink-500">
                          {completed
                            ? 'Sudah selesai'
                            : active
                              ? 'Status saat ini'
                              : 'Menunggu tahap sebelumnya'}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            )}
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-brand-100 bg-white shadow-[0_12px_38px_rgba(18,60,74,0.06)]">
            <div className="flex gap-4 p-5 sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink-500">Alamat Penjemputan</p>
                <p className="mt-1 leading-relaxed font-extrabold text-ink-900">
                  {order.pickupAddress}
                </p>
              </div>
            </div>
            {order.pickupDateLabel && (
              <div className="flex gap-4 border-t border-brand-100 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <CalendarDays className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-500">Jadwal Penjemputan</p>
                  <p className="mt-1 leading-relaxed font-extrabold text-ink-900">
                    {order.pickupDateLabel}
                    {order.pickupTimeLabel ? `, ${order.pickupTimeLabel} WIB` : ''}
                  </p>
                </div>
              </div>
            )}
            {order.notes && (
              <div className="flex gap-4 border-t border-brand-100 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <NotebookPen className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-500">Catatan</p>
                  <p className="mt-1 leading-relaxed font-extrabold text-ink-900">
                    {order.notes}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="rounded-[2rem] bg-brand-800 p-6 text-white shadow-xl shadow-brand-800/20 lg:sticky lg:top-24">
          <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-brand-100 uppercase">
            <Shirt className="size-4" aria-hidden="true" />
            Rincian Biaya
          </p>
          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Layanan</dt>
              <dd className="font-extrabold">{service.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Tarif</dt>
              <dd className="font-extrabold">{formatRupiah(service.pricePerKg)}/kg</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Estimasi berat</dt>
              <dd className="font-extrabold">{formatWeight(order.estimatedWeightKg)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Estimasi biaya</dt>
              <dd className="font-extrabold">{formatRupiah(order.estimatedTotal)}</dd>
            </div>
            {order.actualWeightKg && (
              <div className="flex justify-between gap-4">
                <dt className="text-brand-100">Berat timbangan</dt>
                <dd className="font-extrabold">{formatWeight(order.actualWeightKg)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Estimasi selesai</dt>
              <dd className="font-extrabold">{order.estimatedCompletionLabel}</dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="text-sm font-bold text-brand-100">
              {order.finalTotal ? 'Tagihan akhir' : 'Estimasi tagihan'}
            </p>
            <p className="mt-2 text-4xl font-extrabold tracking-tight">
              {formatRupiah(order.finalTotal ?? order.estimatedTotal)}
            </p>
            {!order.finalTotal && order.status !== 'dibatalkan' && (
              <p className="mt-3 text-sm leading-relaxed text-brand-50">
                Total akhir muncul setelah cucian ditimbang.
              </p>
            )}
          </div>

          {canPay && (
            <Link
              to={`/payment/${order.id}`}
              className="mt-6 block rounded-full bg-white px-6 py-3.5 text-center font-extrabold text-brand-800 transition hover:bg-brand-50"
            >
              Bayar Sekarang
            </Link>
          )}

          {order.status !== 'dibatalkan' && order.status !== 'diterima' && (
            <div className="mt-6 border-t border-white/15 pt-5">
              {canCancel ? (
                confirmingCancel ? (
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-sm leading-relaxed font-semibold">
                      Batalkan pesanan ini? Tindakan ini hanya tersedia sebelum penjemputan.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="rounded-full bg-red-500 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-red-600"
                      >
                        Ya, Batalkan
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingCancel(false)}
                        className="rounded-full border border-white/25 px-4 py-2.5 text-sm font-extrabold transition hover:bg-white/10"
                      >
                        Kembali
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingCancel(true)}
                    className="w-full rounded-full border border-white/25 px-6 py-3.5 font-extrabold transition hover:bg-white/10"
                  >
                    Batalkan Pesanan
                  </button>
                )
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-full border border-white/15 px-6 py-3.5 font-extrabold text-white/50"
                >
                  Pembatalan Tidak Tersedia
                </button>
              )}
              {!canCancel && (
                <p className="mt-3 text-sm leading-relaxed text-brand-50">
                  Pesanan tidak dapat dibatalkan setelah cucian dijemput.
                </p>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
