<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { ArrowLeftIcon, CurrencyDollarIcon } from '@heroicons/vue/24/outline';

const router = useRouter();
const uiStore = useUIStore();

onMounted(() => {
  uiStore.setPageTitle('Transacciones');
  uiStore.setBreadcrumbs([
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Transacciones' },
  ]);
});
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <ArrowLeftIcon class="w-5 h-5" />
      </button>
      <div class="flex-1">
        <h1 class="text-2xl font-bold text-neutral-900">Transacciones</h1>
        <p class="text-neutral-500">Historial de ventas y rentas</p>
      </div>
    </div>

    <!-- Placeholder Content -->
    <div class="card p-12 text-center">
      <CurrencyDollarIcon class="w-16 h-16 text-neutral-300 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-neutral-900 mb-2">Coming soon</h3>
      <p class="text-neutral-500 mb-6">Esta funcionalidad estara disponible proximamente</p>
      <button @click="router.back()" class="btn-secondary">
        Volver
      </button>
    </div>
  </div>
</template>
