import { ref, computed } from 'vue'
import type { Expense } from '../types/expense'

const BASE = 'http://localhost:8080/expenses'
const PAGE_SIZE = 10

const expenses = ref<Expense[]>([])
const isLoading = ref(false)
const loadError = ref<string | null>(null)
const hasMore = ref(false)

export interface FetchParams {
  month?: number
  year?: number
  limit?: number
  offset?: number
}

function buildUrl(params: FetchParams): string {
  const url = new URL(BASE)
  if (params.month != null) url.searchParams.set('month', String(params.month))
  if (params.year != null) url.searchParams.set('year', String(params.year))
  if (params.limit != null) url.searchParams.set('limit', String(params.limit))
  if (params.offset != null) url.searchParams.set('offset', String(params.offset))
  return url.toString()
}

export function useExpenses() {
  async function fetchExpenses(params: FetchParams = {}) {
    isLoading.value = true
    loadError.value = null
    hasMore.value = false
    try {
      const res = await fetch(buildUrl(params))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as Expense[]
      expenses.value = data
      hasMore.value = params.limit != null && data.length >= params.limit
    } catch (e) {
      loadError.value = String(e)
    } finally {
      isLoading.value = false
    }
  }

  async function loadMore(params: FetchParams = {}) {
    if (isLoading.value || !hasMore.value) return
    isLoading.value = true
    loadError.value = null
    try {
      const limit = params.limit ?? PAGE_SIZE
      const offset = expenses.value.length
      const res = await fetch(buildUrl({ ...params, limit, offset }))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as Expense[]
      expenses.value = [...expenses.value, ...data]
      hasMore.value = data.length >= limit
    } catch (e) {
      loadError.value = String(e)
    } finally {
      isLoading.value = false
    }
  }

  const monthTotal = computed(() =>
    expenses.value.reduce((sum, e) => sum + Number(e.amount), 0),
  )

  return { expenses, isLoading, loadError, fetchExpenses, loadMore, hasMore, monthTotal }
}
