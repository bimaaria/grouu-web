<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import BottomNav from './components/BottomNav.vue'
import AppToast from './components/AppToast.vue'

const route = useRoute()
const isRecordView = computed(() => route.name === 'record')
</script>

<template>
  <div class="shell">
    <AppHeader v-if="!isRecordView" />
    <RouterView />
    <BottomNav v-if="!isRecordView" />
  </div>
  <AppToast />
</template>
