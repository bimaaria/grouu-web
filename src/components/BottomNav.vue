<script setup lang="ts">
import { House, Clock, BarChart2, Settings } from 'lucide-vue-next'
import { useRouter, useRoute } from 'vue-router'
import type { Component } from 'vue'

interface NavItem {
  name: string
  path: string
  icon: Component
  label: string
}

const router = useRouter()
const route = useRoute()

const navItems: NavItem[] = [
  { name: 'home', path: '/', icon: House, label: 'Home' },
  { name: 'history', path: '/history', icon: Clock, label: 'History' },
  { name: 'stats', path: '/stats', icon: BarChart2, label: 'Stats' },
  { name: 'settings', path: '/settings', icon: Settings, label: 'Settings' },
]
</script>

<template>
  <nav class="bottom-nav">
    <button
      v-for="item in navItems"
      :key="item.name"
      class="nav-item"
      :class="{ active: route.name === item.name }"
      @click="router.push(item.path)"
    >
      <component :is="item.icon" :size="20" />
      <span class="nav-label">{{ item.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  height: var(--nav-h);
  background: var(--surface);
  border-top: 1px solid var(--border);
  display: flex;
  align-items: stretch;
  z-index: 30;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border: none;
  background: transparent;
  cursor: pointer;
  outline: none;
  padding: 8px 4px;
  color: var(--inactive);
  transition: color 150ms ease;
  min-height: 44px;
  font-family: 'Poppins', sans-serif;
}

.nav-item.active { color: var(--primary); }

.nav-label {
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
}
</style>
