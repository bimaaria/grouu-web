<script setup lang="ts">
import { onMounted } from 'vue'
import ExpenseList from '../components/ExpenseList.vue'
import { useExpenses } from '../composables/useExpenses'

const { expenses, isLoading, loadError, fetchExpenses } = useExpenses()

onMounted(fetchExpenses)
</script>

<template>
  <div class="scroll-body">
    <div class="page-header">All Expenses</div>
    <ExpenseList :expenses="expenses" :is-loading="isLoading" :load-error="loadError" />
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

.page-header {
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 16px;
}
</style>
