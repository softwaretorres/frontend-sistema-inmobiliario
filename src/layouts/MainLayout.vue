<script setup lang="ts">
import { computed } from 'vue';
import { useUIStore } from '@/stores/ui.store';
import TheSidebar from '@/components/layout/TheSidebar.vue';
import TheHeader from '@/components/layout/TheHeader.vue';
import ToastContainer from '@/components/ui/ToastContainer.vue';
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue';

const uiStore = useUIStore();

const mainClass = computed(() => ({
  'lg:ml-64': uiStore.sidebarOpen && !uiStore.sidebarCollapsed,
  'lg:ml-20': uiStore.sidebarOpen && uiStore.sidebarCollapsed,
}));
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <!-- Sidebar -->
    <TheSidebar />

    <!-- Main content -->
    <div
      class="transition-all duration-300"
      :class="mainClass"
    >
      <!-- Header -->
      <TheHeader />

      <!-- Page content -->
      <main class="p-6">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Toast notifications -->
    <ToastContainer />

    <!-- Confirm dialog -->
    <ConfirmDialog />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
