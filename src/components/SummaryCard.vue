<script setup lang="ts">
defineProps<{
  total: number
  period: string
}>()
</script>

<template>
  <div class="summary-card">
    <div class="summary-label">Total this month</div>
    <div class="summary-amount-row">
      <span class="summary-currency">Rp</span>
      <span class="summary-amount">{{ total.toLocaleString() }}</span>
    </div>
    <div class="summary-period">{{ period }}</div>
  </div>
</template>

<style scoped>
.summary-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 4px solid var(--primary);
  border-radius: var(--r-card);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  padding: 20px;
  margin-bottom: 28px;
}

.summary-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.summary-amount-row {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.summary-currency {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-muted);
}

.summary-amount {
  font-size: 30px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -1px;
  line-height: 1.1;
}

.summary-period {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  margin-top: 8px;
}
</style>
