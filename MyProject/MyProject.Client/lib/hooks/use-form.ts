import { useState, useCallback } from 'react'

export interface FormField<T> {
  value: T
  error?: string
  touched: boolean
}

export type FormState<T extends Record<string, any>> = {
  [K in keyof T]: FormField<T[K]>
}

export function useForm<T extends Record<string, any>>(initial: T) {
  const [fields, setFields] = useState<FormState<T>>(() => {
    const s = {} as FormState<T>
    for (const k in initial) {
      s[k] = { value: initial[k], error: undefined, touched: false } as any
    }
    return s
  })
  const [submitting, setSubmitting] = useState(false)

  const setValue = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setFields(prev => ({
      ...prev,
      [key]: { ...prev[key], value, error: undefined, touched: true },
    }))
  }, [])

  const setError = useCallback(<K extends keyof T>(key: K, error: string) => {
    setFields(prev => ({
      ...prev,
      [key]: { ...prev[key], error },
    }))
  }, [])

  const reset = useCallback(() => {
    const s = {} as FormState<T>
    for (const k in initial) {
      s[k] = { value: initial[k], error: undefined, touched: false } as any
    }
    setFields(s)
    setSubmitting(false)
  }, [initial])

  const values = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, (v as FormField<any>).value])
  ) as T

  const errors = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, (v as FormField<any>).error])
  ) as Record<keyof T, string | undefined>

  return { fields, values, errors, submitting, setSubmitting, setValue, setError, reset }
}

export function useToast() {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }, [])

  return { toast, showToast }
}
