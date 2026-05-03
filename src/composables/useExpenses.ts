import { ref, computed } from 'vue'
import type { Expense } from '../types/expense'

const expenses = ref<Expense[]>([])
const isLoading = ref(false)
const loadError = ref<string | null>(null)

export function useExpenses() {
  async function fetchExpenses() {
    isLoading.value = true
    loadError.value = null
    try {
      const res = await fetch('http://localhost:8080/expenses')
      const data = await res.json() as Expense[]
      expenses.value = data
    } catch (e) {
      loadError.value = String(e)
    } finally {
      isLoading.value = false
    }
  }

  const now = new Date()
  const monthTotal = computed(() =>
    expenses.value
      .filter(e => {
        const d = new Date(e.date)
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
      })
      .reduce((sum, e) => sum + Number(e.amount), 0),
  )

  return { expenses, isLoading, loadError, fetchExpenses, monthTotal }
}
