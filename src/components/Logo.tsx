import { Link } from 'react-router-dom'

// Logo dipakai di header dan nanti di halaman login/registrasi.
export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Pury Laundry — Beranda">
      <span className="grid size-10 place-items-center rounded-2xl bg-brand-600 text-white shadow-sm shadow-brand-600/25">
        <svg viewBox="0 0 64 64" className="size-6" fill="none" aria-hidden="true">
          <path
            d="M32 10a7 7 0 1 1 7 7c-3.5 0-7 2.4-7 6"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M32 25 10 44a3 3 0 0 0 2 5h40a3 3 0 0 0 2-5L32 25Z"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-lg font-extrabold tracking-tight text-ink-900">Pury</span>
        <span className="block text-lg font-extrabold tracking-tight text-brand-700">Laundry</span>
      </span>
    </Link>
  )
}
