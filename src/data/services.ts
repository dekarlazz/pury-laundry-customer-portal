import type { LaundryService } from '../types/laundry'

// Data layanan disimpan terpisah dari tampilan.
// Nanti data ini juga dipakai di formulir pesanan dan perhitungan biaya,
// jadi harga cukup diubah di satu tempat.
export const laundryServices: LaundryService[] = [
  {
    id: 'reguler',
    name: 'Reguler',
    description: 'Cuci, kering, setrika, dan lipat rapi.',
    pricePerKg: 6000,
    durationLabel: '2 hari',
    estimatedDays: 2,
  },
  {
    id: 'express',
    name: 'Express',
    description: 'Prioritas pengerjaan untuk kebutuhan mendesak.',
    pricePerKg: 8000,
    durationLabel: '1 hari',
    estimatedDays: 1,
  },
  {
    id: 'cuci-saja',
    name: 'Cuci Saja',
    description: 'Cuci bersih dan kering, tanpa setrika.',
    pricePerKg: 4000,
    durationLabel: '1 hari',
    estimatedDays: 1,
  },
]
