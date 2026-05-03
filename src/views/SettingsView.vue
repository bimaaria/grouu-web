<template>
  <div class="scroll-body">
    <div class="blank-page">
      <h1 class="page-title">Settings</h1>
      <p class="page-sub">Coming soon</p>
    </div>
  </div>
</template>

<style scoped>
.scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px var(--px) calc(var(--nav-h) + 24px);
}

.blank-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 8px;
  color: var(--inactive);
  text-align: center;
}

.page-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
}

.page-sub {
  font-size: 13px;
  color: var(--text-muted);
}
</style>
