import {
  Banknote,
  CheckCircle2,
  Landmark,
  QrCode,
  ReceiptText,
  Scale,
  Upload,
  Wallet,
} from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PaymentBadge } from '../components/PaymentBadge'
import { useAuth } from '../context/auth'
import { formatRupiah, formatWeight } from '../lib/format'
import { findOrder, getService, updateOrder } from '../lib/orders'
import type { LaundryOrder } from '../types/laundry'

const paymentMethods = [
  {
    id: 'QRIS',
    name: 'QRIS',
    description: 'Pindai kode QR dari aplikasi pembayaran.',
    icon: QrCode,
  },
  {
    id: 'Transfer Bank',
    name: 'Transfer Bank',
    description: 'Transfer ke rekening Pury Laundry.',
    icon: Landmark,
  },
  {
    id: 'E-Wallet',
    name: 'E-Wallet',
    description: 'Bayar melalui dompet digital.',
    icon: Wallet,
  },
  {
    id: 'Tunai',
    name: 'Tunai',
    description: 'Bayar saat cucian diantar kembali.',
    icon: Banknote,
  },
]

// S-07 — Pembayaran dummy.
// Tidak ada uang sungguhan yang diproses; status hanya disimpan di browser.
export function PaymentPage() {
  const { user } = useAuth()
  const { orderId = '' } = useParams()
  const initialOrder = useMemo(
    () => (user ? findOrder(orderId, user.id) : null),
    [orderId, user],
  )
  const [order, setOrder] = useState<LaundryOrder | null>(initialOrder)
  const [method, setMethod] = useState(paymentMethods[0].id)
  const [proofName, setProofName] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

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
  const amount = order.finalTotal ?? order.estimatedTotal
  const canPay =
    order.paymentStatus === 'belum-dibayar' &&
    Boolean(order.finalTotal) &&
    order.status !== 'dibatalkan'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!order || !canPay) return

    if (method !== 'Tunai' && !proofName) {
      setError('Unggah bukti pembayaran terlebih dahulu, atau pilih pembayaran tunai.')
      return
    }

    const updatedOrder = updateOrder({
      ...order,
      paymentStatus: method === 'Tunai' ? 'belum-dibayar' : 'menunggu-verifikasi',
      paymentMethod: method,
    })
    setOrder(updatedOrder)
    setSubmitted(true)
    setError('')
  }

  if (submitted) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="rounded-[2rem] border border-brand-100 bg-white p-6 text-center shadow-[0_18px_50px_rgba(18,60,74,0.07)] sm:p-10">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-50 text-brand-700">
            <CheckCircle2 className="size-9" aria-hidden="true" />
          </span>
          <p className="mt-6 text-sm font-extrabold tracking-wide text-brand-700 uppercase">
            {method === 'Tunai' ? 'Pembayaran Tunai Dipilih' : 'Bukti Pembayaran Terkirim'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
            {formatRupiah(amount)}
          </h1>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink-500">
            {method === 'Tunai'
              ? `Siapkan pembayaran tunai untuk pesanan ${order.id} saat cucian diantar kembali.`
              : `Pembayaran pesanan ${order.id} melalui ${method} sedang menunggu verifikasi admin.`}
          </p>
          <div className="mt-5 flex justify-center">
            <PaymentBadge status={order.paymentStatus} />
          </div>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={`/orders/${order.id}`}
              className="rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition hover:bg-brand-700"
            >
              Lacak Pesanan
            </Link>
            <Link
              to="/history"
              className="rounded-full border border-brand-200 px-6 py-3.5 font-extrabold text-brand-700 transition hover:bg-brand-50"
            >
              Riwayat Pesanan
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">
        Pembayaran
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
        Selesaikan pembayaran
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">
        Pilih metode pembayaran, lalu unggah bukti agar dapat diverifikasi oleh admin.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-brand-100 bg-white p-5 shadow-[0_12px_38px_rgba(18,60,74,0.06)] sm:p-7"
        >
          <fieldset>
            <legend className="text-lg font-extrabold text-ink-900">Metode Pembayaran</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {paymentMethods.map((item) => {
                const Icon = item.icon
                const selected = method === item.id
                return (
                  <label
                    key={item.id}
                    className={`cursor-pointer rounded-3xl border-2 p-4 transition ${
                      selected
                        ? 'border-brand-600 bg-brand-50'
                        : 'border-brand-100 bg-white hover:border-brand-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={item.id}
                      checked={selected}
                      onChange={() => {
                        setMethod(item.id)
                        setError('')
                      }}
                      className="sr-only"
                    />
                    <span className="grid size-11 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="mt-4 block font-extrabold text-ink-900">{item.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-500">
                      {item.description}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          {method !== 'Tunai' && (
            <div className="mt-6">
              <label
                htmlFor="paymentProof"
                className="flex cursor-pointer items-center gap-4 rounded-3xl border border-dashed border-brand-300 bg-brand-50 p-5 transition hover:bg-brand-100/60"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-700">
                  <Upload className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-extrabold text-ink-900">
                    {proofName || 'Unggah bukti pembayaran'}
                  </span>
                  <span className="mt-1 block text-sm text-ink-500">
                    Pastikan nominal dan waktu pembayaran terlihat jelas pada bukti yang diunggah.
                  </span>
                </span>
              </label>
              <input
                id="paymentProof"
                name="paymentProof"
                type="file"
                accept="image/*,.pdf"
                className="sr-only"
                onChange={(event) => {
                  setProofName(event.target.files?.[0]?.name ?? '')
                  setError('')
                }}
              />
            </div>
          )}

          {error && (
            <p role="alert" className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}

          {!order.finalTotal && order.status !== 'dibatalkan' && (
            <p className="mt-5 flex gap-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed font-semibold text-amber-800">
              <Scale className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              Tagihan akhir belum tersedia karena cucian belum ditimbang. Pembayaran dibuka
              setelah berat timbangan dan total akhir diketahui.
            </p>
          )}

          {order.paymentStatus !== 'belum-dibayar' && (
            <p className="mt-5 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">
              Status pembayaran pesanan ini saat ini:{' '}
              <strong>
                {order.paymentStatus === 'lunas' ? 'Lunas' : 'Menunggu verifikasi'}
              </strong>
              {order.paymentMethod ? ` melalui ${order.paymentMethod}` : ''}.
            </p>
          )}

          <button
            type="submit"
            disabled={!canPay}
            className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-ink-500/40"
          >
            {method === 'Tunai' ? 'Pilih Bayar Tunai' : 'Kirim Bukti Pembayaran'}
          </button>
        </form>

        <aside className="rounded-[2rem] bg-brand-800 p-6 text-white shadow-xl shadow-brand-800/20 lg:sticky lg:top-24">
          <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-brand-100 uppercase">
            <ReceiptText className="size-4" aria-hidden="true" />
            Ringkasan Tagihan
          </p>
          <p className="mt-4 font-extrabold">{order.id}</p>
          <p className="mt-1 text-sm text-brand-100">
            {service.name} · {order.createdAtLabel}
          </p>
          <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Estimasi awal</dt>
              <dd className="font-extrabold">
                {formatWeight(order.estimatedWeightKg)} · {formatRupiah(order.estimatedTotal)}
              </dd>
            </div>
            {order.actualWeightKg && (
              <div className="flex justify-between gap-4">
                <dt className="text-brand-100">Berat timbangan</dt>
                <dd className="font-extrabold">{formatWeight(order.actualWeightKg)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Tarif</dt>
              <dd className="font-extrabold">{formatRupiah(service.pricePerKg)}/kg</dd>
            </div>
          </dl>
          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="text-sm font-bold text-brand-100">
              {order.finalTotal ? 'Tagihan akhir' : 'Estimasi tagihan'}
            </p>
            <p className="mt-2 text-4xl font-extrabold tracking-tight">
              {formatRupiah(amount)}
            </p>
          </div>
          <Link
            to={`/orders/${order.id}`}
            className="mt-6 block text-center font-extrabold text-brand-100 underline decoration-brand-300 underline-offset-4 hover:text-white"
          >
            Kembali ke detail pesanan
          </Link>
        </aside>
      </div>
    </section>
  )
}
