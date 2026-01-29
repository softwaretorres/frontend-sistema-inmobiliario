<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { ArrowLeftIcon, UserPlusIcon } from '@heroicons/vue/24/outline';

const router = useRouter();
const route = useRoute();
const uiStore = useUIStore();

const isEditing = computed(() => !!route.params.id);

onMounted(() => {
  const title = isEditing.value ? 'Editar Propietario' : 'Nuevo Propietario';
  uiStore.setPageTitle(title);
  uiStore.setBreadcrumbs([
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Propietarios', path: '/owners' },
    { label: isEditing.value ? 'Editar' : 'Nuevo' },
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
        <h1 class="text-2xl font-bold text-neutral-900">
          {{ isEditing ? 'Editar Propietario' : 'Nuevo Propietario' }}
        </h1>
        <p class="text-neutral-500">
          {{ isEditing ? 'Modifica los datos del propietario' : 'Registra un nuevo propietario' }}
        </p>
      </div>
    </div>

    <!-- Placeholder Content -->
    <div class="card p-12 text-center">
      <UserPlusIcon class="w-16 h-16 text-neutral-300 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-neutral-900 mb-2">Coming soon</h3>
      <p class="text-neutral-500 mb-6">Esta funcionalidad estara disponible proximamente</p>
      <button @click="router.back()" class="btn-secondary">
        Volver
      </button>
    </div>
  </div>
</template>
