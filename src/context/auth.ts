import { createContext, useContext } from 'react'
import type { Customer } from '../types/laundry'

export interface RegisterInput {
  name: string
  email: string
  phone: string
  password: string
}

export interface AuthContextValue {
  user: Customer | null
  login: (identifier: string, password: string) => boolean
  register: (input: RegisterInput) => { success: boolean; message?: string }
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return context
}
