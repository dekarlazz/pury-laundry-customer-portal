import { History, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { OrderCard } from '../components/OrderCard'
import { useAuth } from '../context/auth'
import { readAllOrders } from '../lib/orders'

type HistoryFilter = 'semua' | 'aktif' | 'selesai'

const filters: { id: HistoryFilter; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'aktif', label: 'Aktif' },
  { id: 'selesai', label: 'Selesai' },
]

// S-08 — Riwayat pesanan pelanggan yang sedang masuk.
export function HistoryPage() {
  const { user } = useAuth()
  const [filter, setFilter] = useState<HistoryFilter>('semua')
  const orders = useMemo(() => (user ? readAllOrders(user.id) : []), [user])

  if (!user) return null

  const visibleOrders = orders.filter((order) => {
    if (filter === 'aktif') {
      return order.status !== 'diterima' && order.status !== 'dibatalkan'
    }
    if (filter === 'selesai') {
      return order.status === 'diterima' || order.status === 'dibatalkan'
    }
    return true
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">
            S-08 · Riwayat Pesanan
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Pesanan {user.name.split(' ')[0]}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">
            Lihat pesanan aktif, pesanan yang sudah diterima, dan status pembayarannya.
          </p>
        </div>
        <Link
          to="/orders/new"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-extrabold text-white transition hover:bg-brand-700"
        >
          <Plus className="size-5" aria-hidden="true" />
          Pesanan Baru
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter riwayat pesanan">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition ${
              filter === item.id
                ? 'bg-brand-600 text-white'
                : 'border border-brand-200 bg-white text-brand-700 hover:bg-brand-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visibleOrders.length > 0 ? (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {visibleOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[2rem] border border-dashed border-brand-200 bg-white p-6 text-center sm:p-10">
          <span className="mx-auto grid size-14 place-items-center rounded-3xl bg-brand-50 text-brand-700">
            <History className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-ink-900">
            Belum ada pesanan di kategori ini
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink-500">
            Pesanan yang kamu buat akan tersimpan di browser ini dan muncul di riwayat.
          </p>
          <Link
            to="/orders/new"
            className="mt-7 inline-flex rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition hover:bg-brand-700"
          >
            Buat Pesanan Baru
          </Link>
        </div>
      )}
    </section>
  )
}
