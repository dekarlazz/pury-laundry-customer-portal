import { ChevronRight, Shirt, WashingMachine, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatRupiah } from '../lib/format'
import type { LaundryService, ServiceId } from '../types/laundry'

const serviceIcons: Record<ServiceId, typeof Shirt> = {
  reguler: Shirt,
  express: Zap,
  'cuci-saja': WashingMachine,
}

interface ServiceCardProps {
  service: LaundryService
}

// Satu komponen ini dirender tiga kali dari data di src/data/services.ts.
// Inilah pola dasar React: data berbeda, tampilan yang sama.
export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = serviceIcons[service.id]

  return (
    <Link
      to={`/orders/new?layanan=${service.id}`}
      className="group flex items-center gap-4 rounded-3xl border border-brand-100 bg-white p-4 shadow-[0_10px_35px_rgba(18,60,74,0.06)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_16px_40px_rgba(18,60,74,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:p-5"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
        <Icon className="size-6" aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-extrabold text-ink-900">{service.name}</span>
          <span className="text-sm font-bold text-brand-700">
            {formatRupiah(service.pricePerKg)}/kg
          </span>
        </span>
        <span className="mt-0.5 block text-sm leading-relaxed text-ink-500">
          {service.description}
        </span>
        <span className="mt-1 block text-xs font-bold tracking-wide text-ink-500 uppercase">
          Estimasi {service.durationLabel}
        </span>
      </span>

      <ChevronRight
        className="size-5 shrink-0 text-ink-500 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
        aria-hidden="true"
      />
    </Link>
  )
}
