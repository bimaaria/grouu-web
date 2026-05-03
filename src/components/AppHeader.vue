<template>
  <header class="app-header">
    <span class="wordmark">Grouu</span>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  height: var(--header-h);
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--px);
  flex-shrink: 0;
}

.wordmark {
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  letter-spacing: -0.4px;
  line-height: 1;
}

.avatar-btn {
  width: 44px;
  height: 44px;
  border-radius: var(--r-pill);
  background: var(--primary);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}
</style>
