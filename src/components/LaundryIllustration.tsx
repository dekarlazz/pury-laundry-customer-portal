// Ilustrasi SVG ringan supaya hero tidak bergantung pada gambar eksternal.
export function LaundryIllustration() {
  return (
    <svg
      viewBox="0 0 420 320"
      role="img"
      aria-label="Keranjang berisi pakaian bersih dengan gelembung sabun"
      className="mx-auto w-full max-w-md drop-shadow-[0_24px_35px_rgba(14,138,155,0.18)]"
    >
      <circle cx="330" cy="62" r="34" fill="#d7f2f5" />
      <circle cx="70" cy="92" r="22" fill="#d7f2f5" />
      <circle cx="96" cy="58" r="10" fill="#b2e4ea" />
      <circle cx="356" cy="126" r="12" fill="#b2e4ea" />
      <path d="M92 150c18-48 58-66 96-48 18-30 58-38 88-16 34-10 62 12 66 44l-250 20Z" fill="#ffffff" />
      <path d="M142 124c22-28 58-30 82-8-24 18-58 20-82 8Z" fill="#b2e4ea" />
      <path d="M226 104c24-24 58-22 78 2-24 16-56 16-78-2Z" fill="#7fcdd8" />
      <path d="M74 148h272l-24 132a24 24 0 0 1-24 20H122a24 24 0 0 1-24-20L74 148Z" fill="#159db0" />
      <path d="M74 148h272l-6 34H80l-6-34Z" fill="#0e8a9b" />
      <g stroke="#d7f2f5" strokeWidth="10" strokeLinecap="round" opacity="0.85">
        <path d="M126 202v62" />
        <path d="M176 202v70" />
        <path d="M226 202v70" />
        <path d="M276 202v62" />
      </g>
      <g fill="#ffffff">
        <circle cx="112" cy="122" r="12" opacity="0.9" />
        <circle cx="322" cy="98" r="15" opacity="0.9" />
        <circle cx="352" cy="154" r="9" opacity="0.9" />
      </g>
      <path d="M58 238l5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Z" fill="#f6c453" />
      <path d="M364 214l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#f6c453" />
    </svg>
  )
}
