<script setup lang="ts">
import { computed } from 'vue'
import { Receipt, WifiOff, ReceiptText, Loader } from 'lucide-vue-next'
import type { Expense } from '../types/expense'

const props = defineProps<{
  expenses: Expense[]
  isLoading: boolean
  loadError: string | null
  limit?: number
}>()

function toISO(raw: string): string {
  const d = new Date(raw)
  if (isNaN(d.getTime())) return String(raw)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function fmtShort(raw: string): string {
  const d = new Date(raw)
  if (isNaN(d.getTime())) return String(raw)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

function toTitleCase(str: string): string {
  return str.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
}

function groupLabel(iso: string): string {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yest = new Date(today)
  yest.setDate(today.getDate() - 1)
  const target = new Date(iso)
  target.setHours(0, 0, 0, 0)
  if (target.getTime() === today.getTime()) return 'Today'
  if (target.getTime() === yest.getTime()) return 'Yesterday'
  return new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
}

const groupedExpenses = computed(() => {
  const source = props.limit ? props.expenses.slice(0, props.limit) : props.expenses
  const groups: Record<string, Expense[]> = {}
  for (const e of source) {
    const k = toISO(e.date)
    ;(groups[k] = groups[k] ?? []).push(e)
  }
  return Object.keys(groups)
    .sort((a, b) => b.localeCompare(a))
    .map(date => ({ date, label: groupLabel(date), items: groups[date] }))
})
</script>

<template>
  <div v-if="isLoading" class="empty-state">
    <Loader :size="32" />
    <span class="empty-state-title">Loading…</span>
  </div>

  <div v-else-if="loadError" class="empty-state">
    <WifiOff :size="32" />
    <span class="empty-state-title">Failed to load</span>
    <span class="empty-state-sub">Check your connection and try again</span>
  </div>

  <div v-else-if="!expenses.length" class="empty-state">
    <ReceiptText :size="32" />
    <span class="empty-state-title">No expenses yet</span>
    <span class="empty-state-sub">Tap the mic button to record your first expense</span>
  </div>

  <template v-else>
    <template v-for="group in groupedExpenses" :key="group.date">
      <div class="date-label">{{ group.label }}</div>
      <div
        v-for="expense in group.items"
        :key="`${expense.date}-${expense.expense}`"
        class="expense-card"
      >
        <div class="expense-icon">
          <Receipt :size="18" />
        </div>
        <div class="expense-info">
          <div class="expense-name">{{ toTitleCase(expense.expense) }}</div>
          <div class="expense-meta">{{ fmtShort(expense.date) }}</div>
        </div>
        <div class="expense-right">
          <span class="expense-amount">Rp {{ Number(expense.amount).toLocaleString() }}</span>
          <span class="expense-badge">General</span>
        </div>
      </div>
    </template>
  </template>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 48px 0;
  text-align: center;
  color: var(--inactive);
}

.empty-state-title { font-size: 14px; font-weight: 600; }
.empty-state-sub   { font-size: 12px; font-weight: 400; }

.date-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 16px 0 8px;
}

.expense-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-card);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.expense-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--primary);
}

.expense-info { flex: 1; min-width: 0; }

.expense-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
}

.expense-meta {
  font-size: 11px;
  font-weight: 500;
  color: var(--text-muted);
  margin-top: 3px;
}

.expense-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex-shrink: 0;
}

.expense-amount {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  white-space: nowrap;
}

.expense-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: var(--r-badge);
  background: #eff6ff;
  color: var(--primary);
}
</style>
