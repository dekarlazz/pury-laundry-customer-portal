import { CalendarClock, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatRupiah, formatWeight } from '../lib/format'
import { getService } from '../lib/orders'
import type { LaundryOrder } from '../types/laundry'
import { PaymentBadge } from './PaymentBadge'
import { StatusBadge } from './StatusBadge'

// Kartu pesanan dipakai di Riwayat agar tampilan dan informasinya konsisten.
export function OrderCard({ order }: { order: LaundryOrder }) {
  const service = getService(order.serviceId)
  const total = order.finalTotal ?? order.estimatedTotal
  const totalLabel = order.finalTotal ? 'Tagihan akhir' : 'Estimasi biaya'

  return (
    <article className="rounded-3xl border border-brand-100 bg-white p-5 shadow-[0_12px_38px_rgba(18,60,74,0.06)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-extrabold tracking-tight text-ink-900">{order.id}</p>
          <p className="mt-1 text-sm text-ink-500">
            {service.name} · {order.createdAtLabel}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={order.status} />
          <PaymentBadge status={order.paymentStatus} />
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-mist-50 p-4 text-sm">
        <div>
          <dt className="font-bold text-ink-500">Berat</dt>
          <dd className="mt-1 font-extrabold text-ink-900">
            {formatWeight(order.actualWeightKg ?? order.estimatedWeightKg)}
            {!order.actualWeightKg && ' (estimasi)'}
          </dd>
        </div>
        <div>
          <dt className="font-bold text-ink-500">{totalLabel}</dt>
          <dd className="mt-1 font-extrabold text-ink-900">{formatRupiah(total)}</dd>
        </div>
        <div className="col-span-2">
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
        {order.paymentStatus === 'belum-dibayar' &&
          order.finalTotal &&
          order.status !== 'dibatalkan' && (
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
}
