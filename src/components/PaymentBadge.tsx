import { paymentStatusLabels } from '../lib/orders'
import type { PaymentStatus } from '../types/laundry'

const paymentStyles: Record<PaymentStatus, string> = {
  'belum-dibayar': 'bg-amber-50 text-amber-700',
  'menunggu-verifikasi': 'bg-sky-50 text-sky-700',
  lunas: 'bg-emerald-50 text-emerald-700',
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-extrabold ${paymentStyles[status]}`}
    >
      {paymentStatusLabels[status]}
    </span>
  )
}
