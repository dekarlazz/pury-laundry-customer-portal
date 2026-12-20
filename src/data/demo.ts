import type { Customer, LaundryOrder } from '../types/laundry'

// Akun demo untuk presentasi. Ini bukan autentikasi sungguhan:
// kata sandi hanya dibandingkan di browser dan tidak dikirim ke server.
export const demoAccount = {
  customer: {
    id: 'customer-nadia',
    name: 'Nadia Putri',
    email: 'nadia@email.com',
    phone: '081234567890',
    address: 'Jl. Kenanga No. 12, RT 03/RW 05',
  } satisfies Customer,
  password: 'laundry123',
}

export const seedOrders: LaundryOrder[] = [
  {
    id: 'PL-20261219-001',
    customerId: demoAccount.customer.id,
    serviceId: 'reguler',
    createdAtLabel: '19 Des 2026',
    estimatedWeightKg: 3.5,
    actualWeightKg: 3.8,
    estimatedTotal: 21000,
    finalTotal: 22800,
    status: 'sedang-diproses',
    paymentStatus: 'belum-dibayar',
    estimatedCompletionLabel: '21 Des 2026',
    pickupAddress: 'Jl. Kenanga No. 12, RT 03/RW 05',
  },
  {
    id: 'PL-20261212-004',
    customerId: demoAccount.customer.id,
    serviceId: 'express',
    createdAtLabel: '12 Des 2026',
    estimatedWeightKg: 3,
    actualWeightKg: 3,
    estimatedTotal: 24000,
    finalTotal: 24000,
    status: 'diterima',
    paymentStatus: 'lunas',
    estimatedCompletionLabel: '13 Des 2026',
    pickupAddress: 'Jl. Kenanga No. 12, RT 03/RW 05',
  },
  {
    id: 'PL-20261205-002',
    customerId: demoAccount.customer.id,
    serviceId: 'reguler',
    createdAtLabel: '5 Des 2026',
    estimatedWeightKg: 3,
    actualWeightKg: 3,
    estimatedTotal: 18000,
    finalTotal: 18000,
    status: 'diterima',
    paymentStatus: 'lunas',
    estimatedCompletionLabel: '7 Des 2026',
    pickupAddress: 'Jl. Kenanga No. 12, RT 03/RW 05',
  },
  {
    id: 'PL-20261128-001',
    customerId: demoAccount.customer.id,
    serviceId: 'cuci-saja',
    createdAtLabel: '28 Nov 2026',
    estimatedWeightKg: 3,
    actualWeightKg: 3,
    estimatedTotal: 12000,
    finalTotal: 12000,
    status: 'diterima',
    paymentStatus: 'lunas',
    estimatedCompletionLabel: '29 Nov 2026',
    pickupAddress: 'Jl. Kenanga No. 12, RT 03/RW 05',
  },
]

export const orderStatusLabels: Record<LaundryOrder['status'], string> = {
  'pesanan-diterima': 'Pesanan diterima',
  dijemput: 'Dijemput',
  ditimbang: 'Ditimbang',
  'sedang-diproses': 'Sedang diproses',
  'menunggu-pembayaran': 'Selesai (menunggu pembayaran)',
  diantar: 'Diantar',
  diterima: 'Diterima',
  dibatalkan: 'Dibatalkan',
}
