// Tipe data utama aplikasi.
// TypeScript akan memberi peringatan jika data layanan tidak mengikuti bentuk ini.
export type ServiceId = 'reguler' | 'express' | 'cuci-saja'

export interface LaundryService {
  id: ServiceId
  name: string
  description: string
  pricePerKg: number
  durationLabel: string
  estimatedDays: number
}
