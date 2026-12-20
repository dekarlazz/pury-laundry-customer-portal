import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  MapPin,
  NotebookPen,
  Scale,
  UserRound,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/auth'
import { formatRupiah, formatWeight } from '../lib/format'
import {
  calculateEstimatedTotal,
  createOrder,
  formatDateLabel,
  getService,
  readOrderDraft,
} from '../lib/orders'
import type { LaundryOrder } from '../types/laundry'

// S-06 — Ringkasan dan konfirmasi pesanan.
// Pesanan baru benar-benar dibuat setelah tombol konfirmasi ditekan.
export function OrderConfirmPage() {
  const { user } = useAuth()
  const draft = useMemo(() => (user ? readOrderDraft(user.id) : null), [user])
  const [createdOrder, setCreatedOrder] = useState<LaundryOrder | null>(null)

  if (!user) return null

  if (createdOrder) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="rounded-[2rem] border border-brand-100 bg-white p-6 text-center shadow-[0_18px_50px_rgba(18,60,74,0.07)] sm:p-10">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-50 text-brand-700">
            <CheckCircle2 className="size-9" aria-hidden="true" />
          </span>
          <p className="mt-6 text-sm font-extrabold tracking-wide text-brand-700 uppercase">
            Pesanan Berhasil Dibuat
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
            {createdOrder.id}
          </h1>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink-500">
            Kurir akan menjemput cucian pada {createdOrder.pickupDateLabel}, pukul{' '}
            {createdOrder.pickupTimeLabel} WIB. Estimasi biaya sementara{' '}
            <strong className="text-ink-900">
              {formatRupiah(createdOrder.estimatedTotal)}
            </strong>
            .
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/dashboard"
              className="rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition hover:bg-brand-700"
            >
              Lihat Dashboard
            </Link>
            <Link
              to="/orders/new"
              className="rounded-full border border-brand-200 px-6 py-3.5 font-extrabold text-brand-700 transition hover:bg-brand-50"
            >
              Buat Pesanan Lain
            </Link>
          </div>
        </div>
      </section>
    )
  }

  if (!draft) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="rounded-[2rem] border border-dashed border-brand-200 bg-white p-6 text-center sm:p-10">
          <span className="mx-auto grid size-14 place-items-center rounded-3xl bg-brand-50 text-brand-700">
            <ClipboardList className="size-7" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink-900">
            Belum ada pesanan untuk diringkas
          </h1>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink-500">
            Isi formulir pesanan terlebih dahulu, lalu ringkasannya akan muncul di sini
            untuk kamu periksa sebelum dikonfirmasi.
          </p>
          <Link
            to="/orders/new"
            className="mt-7 inline-flex rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition hover:bg-brand-700"
          >
            Buat Pesanan Baru
          </Link>
        </div>
      </section>
    )
  }

  const service = getService(draft.serviceId)
  const estimatedTotal = calculateEstimatedTotal(draft)

  const details = [
    {
      icon: UserRound,
      label: 'Pelanggan',
      value: `${user.name} · ${user.phone}`,
    },
    {
      icon: Scale,
      label: 'Layanan & Estimasi Berat',
      value: `${service.name} · ${formatWeight(draft.estimatedWeightKg)} × ${formatRupiah(service.pricePerKg)}/kg`,
    },
    {
      icon: CalendarDays,
      label: 'Jadwal Penjemputan',
      value: `${formatDateLabel(draft.pickupDate)}, ${draft.pickupTime} WIB`,
    },
    {
      icon: MapPin,
      label: 'Alamat Penjemputan',
      value: draft.pickupAddress,
    },
    ...(draft.notes
      ? [
          {
            icon: NotebookPen,
            label: 'Catatan',
            value: draft.notes,
          },
        ]
      : []),
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">
        S-06 · Ringkasan Pesanan
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
        Periksa dulu sebelum konfirmasi
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">
        Pastikan layanan, jadwal, dan alamat penjemputan sudah benar. Kamu masih bisa
        kembali mengubah isian formulir.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="overflow-hidden rounded-[2rem] border border-brand-100 bg-white shadow-[0_12px_38px_rgba(18,60,74,0.06)]">
          {details.map((detail, index) => {
            const Icon = detail.icon
            return (
              <div
                key={detail.label}
                className={`flex gap-4 p-5 sm:p-6 ${index > 0 ? 'border-t border-brand-100' : ''}`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-500">{detail.label}</p>
                  <p className="mt-1 leading-relaxed font-extrabold text-ink-900">
                    {detail.value}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <aside className="rounded-[2rem] bg-brand-800 p-6 text-white shadow-xl shadow-brand-800/20 lg:sticky lg:top-24">
          <p className="text-sm font-bold tracking-wide text-brand-100 uppercase">
            Estimasi Total
          </p>
          <p className="mt-3 text-4xl font-extrabold tracking-tight">
            {formatRupiah(estimatedTotal)}
          </p>
          <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Estimasi selesai</dt>
              <dd className="font-extrabold">{service.durationLabel} setelah penjemputan</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Antar-jemput</dt>
              <dd className="font-extrabold">Gratis</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Pembayaran</dt>
              <dd className="font-extrabold">Setelah ditimbang</dd>
            </div>
          </dl>
          <p className="mt-5 rounded-2xl bg-white/10 px-4 py-3 text-sm leading-relaxed text-brand-50">
            Ini estimasi awal. Tagihan akhir dihitung dari berat timbangan setelah cucian
            diterima.
          </p>
          <button
            type="button"
            onClick={() => setCreatedOrder(createOrder(user, draft))}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-extrabold text-brand-800 transition hover:bg-brand-50"
          >
            <BadgeCheck className="size-5" aria-hidden="true" />
            Konfirmasi Pesanan
          </button>
          <Link
            to="/orders/new"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-extrabold text-white transition hover:bg-white/10"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            Ubah Pesanan
          </Link>
        </aside>
      </div>
    </section>
  )
}
