import type { InputHTMLAttributes, ReactNode } from 'react'

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  icon?: ReactNode
  action?: ReactNode
}

// Komponen field dipakai berulang di Registrasi dan Login.
// Label, ikon, pesan error, dan gaya input cukup diatur di satu tempat.
export function FormField({ label, error, icon, action, id, ...inputProps }: FormFieldProps) {
  const fieldId = id ?? inputProps.name
  const errorId = error && fieldId ? `${fieldId}-error` : undefined

  return (
    <div>
      <label htmlFor={fieldId} className="mb-2 block text-sm font-extrabold text-ink-900">
        {label}
      </label>
      <div
        className={`flex items-center gap-3 rounded-2xl border bg-white px-4 transition focus-within:ring-4 ${
          error
            ? 'border-red-300 focus-within:border-red-400 focus-within:ring-red-100'
            : 'border-brand-100 focus-within:border-brand-500 focus-within:ring-brand-100'
        }`}
      >
        {icon && <span className="shrink-0 text-ink-500">{icon}</span>}
        <input
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className="min-w-0 flex-1 bg-transparent py-3.5 text-[15px] text-ink-900 outline-none placeholder:text-ink-500/70"
          {...inputProps}
        />
        {action}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
