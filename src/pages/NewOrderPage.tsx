import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  NotebookPen,
  Scale,
  Shirt,
  WashingMachine,
  Zap,
} from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/auth'
import { laundryServices } from '../data/services'
import { formatRupiah, formatWeight } from '../lib/format'
import {
  calculateEstimatedTotal,
  getService,
  readOrderDraft,
  saveOrderDraft,
} from '../lib/orders'
import type { ServiceId } from '../types/laundry'

const serviceIcons: Record<ServiceId, typeof Shirt> = {
  reguler: Shirt,
  express: Zap,
  'cuci-saja': WashingMachine,
}

const pickupTimes = ['08.00–10.00', '10.00–12.00', '13.00–15.00', '15.00–17.00', '18.00–20.00']

function todayValue() {
  const today = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`
}

function isServiceId(value: string | null): value is ServiceId {
  return value === 'reguler' || value === 'express' || value === 'cuci-saja'
}

// S-05 — Formulir pesanan baru.
// Isian disimpan sebagai draft agar bisa diperiksa lagi di S-06.
export function NewOrderPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const existingDraft = useMemo(
    () => (user ? readOrderDraft(user.id) : null),
    [user],
  )
  const requestedService = searchParams.get('layanan')

  const [serviceId, setServiceId] = useState<ServiceId>(
    isServiceId(requestedService) ? requestedService : (existingDraft?.serviceId ?? 'reguler'),
  )
  const [weight, setWeight] = useState(String(existingDraft?.estimatedWeightKg ?? 3.5))
  const [pickupDate, setPickupDate] = useState(existingDraft?.pickupDate ?? todayValue())
  const [pickupTime, setPickupTime] = useState(existingDraft?.pickupTime ?? pickupTimes[0])
  const [pickupAddress, setPickupAddress] = useState(
    existingDraft?.pickupAddress ?? user?.address ?? '',
  )
  const [notes, setNotes] = useState(existingDraft?.notes ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!user) return null
  const currentUser = user

  const estimatedWeightKg = Number(weight.replace(',', '.'))
  const validWeight =
    Number.isFinite(estimatedWeightKg) && estimatedWeightKg >= 0.5 && estimatedWeightKg <= 50
  const selectedService = getService(serviceId)
  const estimatedTotal = validWeight
    ? calculateEstimatedTotal({ serviceId, estimatedWeightKg })
    : 0

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}

    if (!validWeight) {
      nextErrors.weight = 'Estimasi berat harus antara 0,5 dan 50 kg.'
    }
    if (!pickupDate || pickupDate < todayValue()) {
      nextErrors.pickupDate = 'Pilih tanggal penjemputan hari ini atau setelahnya.'
    }
    if (pickupAddress.trim().length < 10) {
      nextErrors.pickupAddress = 'Alamat penjemputan minimal 10 karakter.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    saveOrderDraft({
      customerId: currentUser.id,
      serviceId,
      estimatedWeightKg,
      pickupDate,
      pickupTime,
      pickupAddress: pickupAddress.trim(),
      notes: notes.trim(),
    })
    navigate('/orders/confirm')
  }

  const inputClass =
    'w-full rounded-2xl border border-brand-100 bg-white px-4 py-3.5 text-[15px] text-ink-900 outline-none transition placeholder:text-ink-500/70 focus:border-brand-500 focus:ring-4 focus:ring-brand-100'

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-sm font-extrabold tracking-wide text-brand-700 uppercase">
        S-05 · Pesanan Baru
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
        Mau laundry apa hari ini?
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">
        Pilih layanan dan jadwal penjemputan. Biaya yang tampil masih estimasi karena
        tagihan akhir mengikuti berat timbangan.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="grid gap-6">
          <fieldset className="rounded-[2rem] border border-brand-100 bg-white p-5 shadow-[0_12px_38px_rgba(18,60,74,0.06)] sm:p-7">
            <legend className="px-2 text-lg font-extrabold text-ink-900">Pilih Layanan</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {laundryServices.map((service) => {
                const Icon = serviceIcons[service.id]
                const selected = service.id === serviceId
                return (
                  <label
                    key={service.id}
                    className={`cursor-pointer rounded-3xl border-2 p-4 transition ${
                      selected
                        ? 'border-brand-600 bg-brand-50'
                        : 'border-brand-100 bg-white hover:border-brand-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={service.id}
                      checked={selected}
                      onChange={() => setServiceId(service.id)}
                      className="sr-only"
                    />
                    <span className="grid size-11 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="mt-4 block font-extrabold text-ink-900">{service.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-500">
                      {service.description}
                    </span>
                    <span className="mt-3 block font-extrabold text-brand-700">
                      {formatRupiah(service.pricePerKg)}/kg
                    </span>
                    <span className="text-sm font-semibold text-ink-500">
                      Estimasi {service.durationLabel}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="rounded-[2rem] border border-brand-100 bg-white p-5 shadow-[0_12px_38px_rgba(18,60,74,0.06)] sm:p-7">
            <h2 className="text-lg font-extrabold text-ink-900">Detail Penjemputan</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="weight" className="mb-2 flex items-center gap-2 text-sm font-extrabold text-ink-900">
                  <Scale className="size-4 text-brand-700" aria-hidden="true" />
                  Estimasi Berat (kg)
                </label>
                <input
                  id="weight"
                  name="weight"
                  type="number"
                  min="0.5"
                  max="50"
                  step="0.1"
                  inputMode="decimal"
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                  className={inputClass}
                />
                {errors.weight && (
                  <p className="mt-2 text-sm font-semibold text-red-600">{errors.weight}</p>
                )}
              </div>

              <div>
                <label htmlFor="pickupDate" className="mb-2 flex items-center gap-2 text-sm font-extrabold text-ink-900">
                  <CalendarDays className="size-4 text-brand-700" aria-hidden="true" />
                  Tanggal Penjemputan
                </label>
                <input
                  id="pickupDate"
                  name="pickupDate"
                  type="date"
                  min={todayValue()}
                  value={pickupDate}
                  onChange={(event) => setPickupDate(event.target.value)}
                  className={inputClass}
                />
                {errors.pickupDate && (
                  <p className="mt-2 text-sm font-semibold text-red-600">{errors.pickupDate}</p>
                )}
              </div>

              <div>
                <label htmlFor="pickupTime" className="mb-2 flex items-center gap-2 text-sm font-extrabold text-ink-900">
                  <Clock3 className="size-4 text-brand-700" aria-hidden="true" />
                  Jam Penjemputan
                </label>
                <select
                  id="pickupTime"
                  name="pickupTime"
                  value={pickupTime}
                  onChange={(event) => setPickupTime(event.target.value)}
                  className={inputClass}
                >
                  {pickupTimes.map((time) => (
                    <option key={time} value={time}>
                      {time} WIB
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="mb-2 flex items-center gap-2 text-sm font-extrabold text-ink-900">
                  <NotebookPen className="size-4 text-brand-700" aria-hidden="true" />
                  Catatan (opsional)
                </label>
                <input
                  id="notes"
                  name="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Contoh: pakaian putih dipisah"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="pickupAddress" className="mb-2 flex items-center gap-2 text-sm font-extrabold text-ink-900">
                <MapPin className="size-4 text-brand-700" aria-hidden="true" />
                Alamat Penjemputan
              </label>
              <textarea
                id="pickupAddress"
                name="pickupAddress"
                rows={3}
                value={pickupAddress}
                onChange={(event) => setPickupAddress(event.target.value)}
                placeholder="Nama jalan, nomor rumah, RT/RW, dan patokan"
                className={`${inputClass} resize-none`}
              />
              {errors.pickupAddress && (
                <p className="mt-2 text-sm font-semibold text-red-600">
                  {errors.pickupAddress}
                </p>
              )}
            </div>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-brand-800 p-6 text-white shadow-xl shadow-brand-800/20 lg:sticky lg:top-24">
          <p className="text-sm font-bold tracking-wide text-brand-100 uppercase">
            Estimasi Biaya
          </p>
          <p className="mt-3 text-4xl font-extrabold tracking-tight">
            {validWeight ? formatRupiah(estimatedTotal) : '—'}
          </p>
          <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Layanan</dt>
              <dd className="font-extrabold">{selectedService.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Tarif</dt>
              <dd className="font-extrabold">{formatRupiah(selectedService.pricePerKg)}/kg</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Estimasi berat</dt>
              <dd className="font-extrabold">
                {validWeight ? formatWeight(estimatedWeightKg) : 'Belum valid'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-100">Antar-jemput</dt>
              <dd className="font-extrabold">Gratis</dd>
            </div>
          </dl>
          <p className="mt-5 rounded-2xl bg-white/10 px-4 py-3 text-sm leading-relaxed text-brand-50">
            Tagihan akhir dapat berubah mengikuti berat timbangan setelah cucian diterima.
          </p>
          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-extrabold text-brand-800 transition hover:bg-brand-50"
          >
            Lanjut ke Ringkasan
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </aside>
      </form>
    </section>
  )
}
