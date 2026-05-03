<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Mic } from 'lucide-vue-next'
import SummaryCard from '../components/SummaryCard.vue'
import ExpenseList from '../components/ExpenseList.vue'
import { useExpenses } from '../composables/useExpenses'

const router = useRouter()
const { expenses, isLoading, loadError, fetchExpenses, monthTotal } = useExpenses()

const now = new Date()
const period = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

onMounted(() => fetchExpenses({ month: now.getMonth() + 1, year: now.getFullYear() }))
</script>

<template>
  <div class="scroll-body">
    <SummaryCard :total="monthTotal" :period="period" />

    <div class="recorder-hero">
      <button class="recorder-btn" title="Record expense" @click="router.push('/record')">
        <Mic :size="28" />
      </button>
      <span class="recorder-hint">Tap to record expense</span>
    </div>

    <div class="section-heading">Recent Expenses</div>
    <ExpenseList :expenses="expenses" :is-loading="isLoading" :load-error="loadError" :limit="3" />
    <button v-if="!isLoading && !loadError && expenses.length > 3" class="see-more-btn" @click="router.push('/history')">
      See more
    </button>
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

.recorder-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 4px 0 28px;
}

.recorder-btn {
  width: 72px;
  height: 72px;
  border-radius: var(--r-pill);
  background: var(--primary);
  border: none;
  cursor: pointer;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: background 150ms ease;
}

.recorder-btn:hover,
.recorder-btn:active { background: var(--primary-hover); }

.recorder-hint {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
}

.section-heading {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 12px;
  line-height: 1.2;
}

.see-more-btn {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 12px;
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--r-card);
  font-size: 13px;
  font-weight: 600;
  color: var(--primary);
  cursor: pointer;
  transition: background 150ms ease;
}

.see-more-btn:hover,
.see-more-btn:active { background: var(--surface); }
</style>
