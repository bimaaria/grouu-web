<script setup lang="ts">
import { CircleAlert } from 'lucide-vue-next'
import { useToast } from '../composables/useToast'

const { state } = useToast()
</script>

<template>
  <div class="toast" :class="{ show: state.visible }">
    <span class="toast-icon"><CircleAlert :size="16" /></span>
    <div class="toast-body">
      <span class="toast-title">{{ state.title }}</span>
      <span class="toast-message">{{ state.message }}</span>
    </div>
  </div>
</template>

<style scoped>
.toast {
  position: fixed;
  bottom: calc(var(--nav-h) + 12px);
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  background: var(--surface);
  border: 1px solid #fecaca;
  border-radius: var(--r-card);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 14px 16px;
  max-width: 440px;
  width: calc(100% - 32px);
  display: flex;
  gap: 10px;
  align-items: flex-start;
  opacity: 0;
  transition: opacity 150ms ease, transform 150ms ease;
  pointer-events: none;
  z-index: 200;
  color: var(--danger);
}

.toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
  pointer-events: auto;
}

.toast-icon { margin-top: 1px; }

.toast-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.toast-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--text);
  text-transform: capitalize;
  line-height: 1.3;
}

.toast-message {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.5;
}
</style>
