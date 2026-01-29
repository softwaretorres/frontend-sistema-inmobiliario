<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth.store';
import { useUIStore } from '@/stores/ui.store';

const authStore = useAuthStore();
const uiStore = useUIStore();

onMounted(async () => {
  // Initialize stores
  uiStore.initializeDarkMode();
  await authStore.initialize();
});
</script>

<template>
  <router-view />
</template>
