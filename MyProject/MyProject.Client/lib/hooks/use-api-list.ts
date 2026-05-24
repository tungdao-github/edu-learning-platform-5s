import { useState, useCallback, useMemo } from 'react'

export interface ListState<T> {
  items: T[]
  search: string
  filters: Record<string, string>
  sortBy: string
  sortDir: 'asc' | 'desc'
  page: number
  pageSize: number
}

export function useApiList<T>(initialItems: T[] = []) {
  const [state, setState] = useState<ListState<T>>({
    items: initialItems,
    search: '',
    filters: {},
    sortBy: '',
    sortDir: 'asc',
    page: 1,
    pageSize: 10,
  })

  const setItems = useCallback((items: T[]) => {
    setState(prev => ({ ...prev, items, page: 1 }))
  }, [])

  const setSearch = useCallback((search: string) => {
    setState(prev => ({ ...prev, search, page: 1 }))
  }, [])

  const setFilter = useCallback((key: string, value: string) => {
    setState(prev => ({ ...prev, filters: { ...prev.filters, [key]: value }, page: 1 }))
  }, [])

  const setSortBy = useCallback((field: string) => {
    setState(prev => ({
      ...prev,
      sortBy: field,
      sortDir: prev.sortBy === field && prev.sortDir === 'asc' ? 'desc' : 'asc',
    }))
  }, [])

  const setPage = useCallback((page: number) => {
    setState(prev => ({ ...prev, page }))
  }, [])

  const totalPages = useMemo(() => Math.max(1, Math.ceil(state.items.length / state.pageSize)), [state.items.length, state.pageSize])

  const paginated = useMemo(() => {
    const start = (state.page - 1) * state.pageSize
    return state.items.slice(start, start + state.pageSize)
  }, [state.items, state.page, state.pageSize])

  return { ...state, setItems, setSearch, setFilter, setSortBy, setPage, totalPages, paginated }
}
