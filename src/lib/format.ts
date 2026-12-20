// Mengubah angka 6000 menjadi "Rp6.000" dengan format Indonesia.
export function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

// Mengubah angka 3.5 menjadi "3,5 kg" dengan format Indonesia.
export function formatWeight(value: number): string {
  return `${value.toLocaleString('id-ID', { maximumFractionDigits: 1 })} kg`
}
