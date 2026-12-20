import { orderStatusLabels } from '../data/demo'
import type { OrderStatus } from '../types/laundry'

const statusStyles: Record<OrderStatus, string> = {
  'pesanan-diterima': 'bg-brand-50 text-brand-700',
  dijemput: 'bg-sky-50 text-sky-700',
  ditimbang: 'bg-violet-50 text-violet-700',
  'sedang-diproses': 'bg-brand-50 text-brand-700',
  'menunggu-pembayaran': 'bg-amber-50 text-amber-700',
  diantar: 'bg-sky-50 text-sky-700',
  diterima: 'bg-emerald-50 text-emerald-700',
  dibatalkan: 'bg-red-50 text-red-700',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-extrabold ${statusStyles[status]}`}
    >
      {orderStatusLabels[status]}
    </span>
  )
}
