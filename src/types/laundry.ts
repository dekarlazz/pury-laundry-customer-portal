// Tipe data utama aplikasi.
// TypeScript akan memberi peringatan jika data tidak mengikuti bentuk ini.
export type ServiceId = 'reguler' | 'express' | 'cuci-saja'

export interface LaundryService {
  id: ServiceId
  name: string
  description: string
  pricePerKg: number
  durationLabel: string
  estimatedDays: number
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
}

export type OrderStatus =
  | 'pesanan-diterima'
  | 'dijemput'
  | 'ditimbang'
  | 'sedang-diproses'
  | 'menunggu-pembayaran'
  | 'diantar'
  | 'diterima'

export type PaymentStatus = 'belum-dibayar' | 'menunggu-verifikasi' | 'lunas'

export interface LaundryOrder {
  id: string
  customerId: string
  serviceId: ServiceId
  createdAtLabel: string
  estimatedWeightKg: number
  actualWeightKg?: number
  estimatedTotal: number
  finalTotal?: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  estimatedCompletionLabel: string
  pickupAddress: string
}
