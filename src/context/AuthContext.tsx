import { useMemo, useState, type ReactNode } from 'react'
import { demoAccount } from '../data/demo'
import type { Customer } from '../types/laundry'
import { AuthContext, type AuthContextValue } from './auth'

interface RegisteredAccount {
  customer: Customer
  password: string
}

const ACCOUNTS_KEY = 'pury-laundry-accounts'
const LEGACY_ACCOUNT_KEY = 'pury-laundry-account'
const SESSION_KEY = 'pury-laundry-session'

function readJson<T>(key: string): T | null {
  try {
    const value = window.localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : null
  } catch {
    return null
  }
}

function readRegisteredAccounts(): RegisteredAccount[] {
  const accounts = readJson<RegisteredAccount[]>(ACCOUNTS_KEY)
  if (Array.isArray(accounts)) return accounts

  // Pindahkan akun dari format lama (satu akun) ke format daftar akun.
  const legacyAccount = readJson<RegisteredAccount>(LEGACY_ACCOUNT_KEY)
  return legacyAccount ? [legacyAccount] : []
}

function normalizePhone(value: string) {
  return value.replace(/[\s-]/g, '')
}

// AuthContext menyimpan pengguna yang sedang masuk agar bisa dibaca
// oleh Layout, Dashboard, dan halaman lain tanpa mengoper props ke mana-mana.
// Untuk demo, akun dan sesi disimpan di localStorage browser masing-masing
// pengunjung. Akun demo Nadia terpisah di kode dan tidak pernah tertimpa.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Customer | null>(() => readJson<Customer>(SESSION_KEY))

  const value = useMemo<AuthContextValue>(
    () => ({
      user,

      login(identifier, password) {
        const normalizedIdentifier = identifier.trim().toLowerCase()
        const accounts: RegisteredAccount[] = [demoAccount, ...readRegisteredAccounts()]

        const matchedAccount = accounts.find((account) => {
          const emailMatches = account.customer.email.toLowerCase() === normalizedIdentifier
          const phoneMatches =
            normalizePhone(account.customer.phone) === normalizePhone(identifier)
          return (emailMatches || phoneMatches) && account.password === password
        })

        if (!matchedAccount) return false

        setUser(matchedAccount.customer)
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(matchedAccount.customer))
        return true
      },

      register(input) {
        const email = input.email.trim().toLowerCase()
        const registeredAccounts = readRegisteredAccounts()
        const emailAlreadyUsed =
          email === demoAccount.customer.email ||
          registeredAccounts.some((account) => account.customer.email === email)

        if (emailAlreadyUsed) {
          return {
            success: false,
            message: 'Email ini sudah terdaftar. Silakan masuk dengan akun tersebut.',
          }
        }

        const account: RegisteredAccount = {
          customer: {
            id: `customer-${Date.now()}`,
            name: input.name.trim(),
            email,
            phone: input.phone.trim(),
            address: '',
          },
          password: input.password,
        }

        window.localStorage.setItem(
          ACCOUNTS_KEY,
          JSON.stringify([...registeredAccounts, account]),
        )
        window.localStorage.removeItem(LEGACY_ACCOUNT_KEY)
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(account.customer))
        setUser(account.customer)
        return { success: true }
      },

      logout() {
        setUser(null)
        window.localStorage.removeItem(SESSION_KEY)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
