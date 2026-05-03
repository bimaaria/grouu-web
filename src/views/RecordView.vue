<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowLeft, Mic } from 'lucide-vue-next'
import { useRecorder } from '../composables/useRecorder'
import { useExpenses } from '../composables/useExpenses'
import { useToast } from '../composables/useToast'

const router = useRouter()
const { fetchExpenses } = useExpenses()
const { showToast } = useToast()

const { isRecording, isProcessing, status, toggle, cancelRecording } = useRecorder(
  async () => {
    await fetchExpenses()
    router.push('/')
  },
  (err) => showToast(err),
)

function handleBack() {
  if (isRecording.value) cancelRecording()
  router.push('/')
}
</script>

<template>
  <div class="record-header">
    <button class="back-btn" title="Back" @click="handleBack">
      <ArrowLeft :size="18" />
    </button>
    <div>
      <div class="record-header-sub">Voice Input</div>
      <div class="record-header-title">New Expense</div>
    </div>
  </div>

  <div class="record-body">
    <div class="mic-hint">
      <div class="mic-hint-title">Record your expense</div>
      <div class="mic-hint-sub">
        Say something like<br />"Lunch at warung for 25 thousand"
      </div>
    </div>

    <div class="mic-wrapper">
      <div class="pulse-ring" :class="{ active: isRecording }"></div>
      <button
        class="mic-btn"
        title="Tap to record"
        :class="{ recording: isRecording }"
        :disabled="isProcessing"
        @click="toggle"
      >
        <Mic :size="34" />
      </button>
    </div>

    <div class="rec-status" :class="{ recording: isRecording }">{{ status }}</div>
  </div>
</template>

<style scoped>
.record-header {
  height: var(--header-h);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 var(--px);
  flex-shrink: 0;
}

.back-btn {
  width: 44px;
  height: 44px;
  border-radius: var(--r-btn);
  border: 1px solid var(--border);
  background: var(--surface);
  cursor: pointer;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text);
  transition: background 150ms ease;
  flex-shrink: 0;
}

.back-btn:hover,
.back-btn:active { background: var(--bg); }

.record-header-sub {
  font-size: 11px;
  font-weight: 500;
  color: var(--text-muted);
  line-height: 1;
  margin-bottom: 2px;
}

.record-header-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  line-height: 1.2;
}

.record-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 var(--px) calc(40px + env(safe-area-inset-bottom));
}

.mic-hint { text-align: center; }

.mic-hint-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
  line-height: 1.2;
}

.mic-hint-sub {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.6;
}

.mic-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pulse-ring {
  position: absolute;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: rgba(37, 99, 235, 0.12);
  pointer-events: none;
}

.pulse-ring.active { animation: pulse-out 1.4s ease-out infinite; }

@keyframes pulse-out {
  0%   { transform: scale(1);   opacity: 0.8; }
  100% { transform: scale(2.4); opacity: 0;   }
}

.mic-btn {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  border: none;
  background: var(--primary);
  cursor: pointer;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  color: #fff;
  transition: background 150ms ease;
}

.mic-btn:hover    { background: var(--primary-hover); }
.mic-btn.recording { background: var(--danger); }
.mic-btn:disabled { opacity: 0.7; cursor: not-allowed; }

.rec-status {
  font-size: 13px;
  font-weight: 600;
  min-height: 20px;
  color: var(--text-muted);
  text-align: center;
}

.rec-status.recording { color: var(--danger); }
</style>
