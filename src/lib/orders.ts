import { laundryServices } from '../data/services'
import type { Customer, LaundryOrder, OrderDraft } from '../types/laundry'

const DRAFT_KEY = 'pury-laundry-order-draft'
const ORDERS_KEY = 'pury-laundry-created-orders'

function readJson<T>(key: string): T | null {
  try {
    const value = window.localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : null
  } catch {
    return null
  }
}

export function getService(serviceId: OrderDraft['serviceId']) {
  return laundryServices.find((service) => service.id === serviceId) ?? laundryServices[0]
}

export function calculateEstimatedTotal(draft: Pick<OrderDraft, 'serviceId' | 'estimatedWeightKg'>) {
  return Math.round(getService(draft.serviceId).pricePerKg * draft.estimatedWeightKg)
}

export function saveOrderDraft(draft: OrderDraft) {
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
}

export function readOrderDraft(customerId: string): OrderDraft | null {
  const draft = readJson<OrderDraft>(DRAFT_KEY)
  return draft?.customerId === customerId ? draft : null
}

export function clearOrderDraft() {
  window.localStorage.removeItem(DRAFT_KEY)
}

export function readCreatedOrders(): LaundryOrder[] {
  const orders = readJson<LaundryOrder[]>(ORDERS_KEY)
  return Array.isArray(orders) ? orders : []
}

export function formatDateLabel(dateValue: string) {
  const [year, month, day] = dateValue.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function addDays(dateValue: string, days: number) {
  const [year, month, day] = dateValue.split('-').map(Number)
  const date = new Date(year, month - 1, day + days)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function formatShortDateLabel(dateValue: string) {
  const [year, month, day] = dateValue.split('-').map(Number)
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function createOrderId(createdOrders: LaundryOrder[]) {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const sequence = String(createdOrders.length + 2).padStart(3, '0')
  return `PL-${datePart}-${sequence}`
}

// Mengubah draft S-05/S-06 menjadi pesanan aktif yang tersimpan
// di localStorage browser pengunjung.
export function createOrder(customer: Customer, draft: OrderDraft): LaundryOrder {
  const service = getService(draft.serviceId)
  const createdOrders = readCreatedOrders()
  const today = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  const todayValue = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`

  const order: LaundryOrder = {
    id: createOrderId(createdOrders),
    customerId: customer.id,
    serviceId: draft.serviceId,
    createdAtLabel: formatShortDateLabel(todayValue),
    estimatedWeightKg: draft.estimatedWeightKg,
    estimatedTotal: calculateEstimatedTotal(draft),
    status: 'pesanan-diterima',
    paymentStatus: 'belum-dibayar',
    estimatedCompletionLabel: formatShortDateLabel(
      addDays(draft.pickupDate, service.estimatedDays),
    ),
    pickupAddress: draft.pickupAddress,
    pickupDateLabel: formatDateLabel(draft.pickupDate),
    pickupTimeLabel: draft.pickupTime,
    notes: draft.notes || undefined,
  }

  window.localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...createdOrders]))
  clearOrderDraft()
  return order
}
