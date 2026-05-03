<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import ExpenseList from '../components/ExpenseList.vue'
import { useExpenses } from '../composables/useExpenses'

const PAGE_SIZE = 10

const { expenses, isLoading, loadError, fetchExpenses, loadMore, hasMore } = useExpenses()

const now = new Date()
const selectedYear = ref(now.getFullYear())
const selectedMonth = ref(now.getMonth() + 1)

const periodLabel = computed(() =>
  new Date(selectedYear.value, selectedMonth.value - 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  }),
)

const isCurrentMonth = computed(
  () =>
    selectedYear.value === now.getFullYear() && selectedMonth.value === now.getMonth() + 1,
)

function currentParams() {
  return { month: selectedMonth.value, year: selectedYear.value, limit: PAGE_SIZE }
}

async function load() {
  await fetchExpenses(currentParams())
}

function prevMonth() {
  if (selectedMonth.value === 1) {
    selectedMonth.value = 12
    selectedYear.value--
  } else {
    selectedMonth.value--
  }
  load()
}

function nextMonth() {
  if (isCurrentMonth.value) return
  if (selectedMonth.value === 12) {
    selectedMonth.value = 1
    selectedYear.value++
  } else {
    selectedMonth.value++
  }
  load()
}

function onScroll(e: Event) {
  const el = e.target as HTMLElement
  if (el.scrollHeight - el.scrollTop - el.clientHeight < 80) {
    loadMore(currentParams())
  }
}

onMounted(load)
</script>

<template>
  <div class="scroll-body" @scroll="onScroll">
    <div class="month-nav">
      <button class="nav-btn" @click="prevMonth">
        <ChevronLeft :size="18" />
      </button>
      <span class="month-label">{{ periodLabel }}</span>
      <button class="nav-btn" :disabled="isCurrentMonth" @click="nextMonth">
        <ChevronRight :size="18" />
      </button>
    </div>

    <ExpenseList :expenses="expenses" :is-loading="isLoading" :load-error="loadError" />

    <div v-if="isLoading && expenses.length > 0" class="load-more-hint">Loading more…</div>
    <div v-else-if="!hasMore && !isLoading && expenses.length > 0" class="end-hint">
      All expenses loaded
    </div>
  </div>
</template>

<style scoped>
.scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px var(--px) calc(var(--nav-h) + 24px);
  -webkit-overflow-scrolling: touch;
}

.scroll-body::-webkit-scrollbar { display: none; }

.month-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.month-label {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
}

.nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--r-pill);
  border: 1px solid var(--border);
  background: none;
  cursor: pointer;
  color: var(--text);
  transition: background 150ms ease;
}

.nav-btn:hover:not(:disabled) { background: var(--surface); }

.nav-btn:disabled {
  opacity: 0.3;
  cursor: default;
}

.load-more-hint,
.end-hint {
  text-align: center;
  font-size: 13px;
  color: var(--text-muted);
  padding: 16px 0 4px;
}
</style>
