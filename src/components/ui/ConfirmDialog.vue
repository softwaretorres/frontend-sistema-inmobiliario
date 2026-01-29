<script setup lang="ts">
import { computed } from 'vue';
import { useUIStore } from '@/stores/ui.store';
import { Dialog, DialogPanel, DialogTitle, TransitionRoot, TransitionChild } from '@headlessui/vue';
import { ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/vue/24/outline';

const uiStore = useUIStore();

const iconComponent = computed(() => {
  return uiStore.confirmDialog.variant === 'danger' || uiStore.confirmDialog.variant === 'warning'
    ? ExclamationTriangleIcon
    : InformationCircleIcon;
});

const iconClasses = computed(() => {
  switch (uiStore.confirmDialog.variant) {
    case 'danger':
      return 'bg-red-100 text-red-600';
    case 'warning':
      return 'bg-amber-100 text-amber-600';
    default:
      return 'bg-primary-100 text-primary-600';
  }
});

const confirmButtonClasses = computed(() => {
  switch (uiStore.confirmDialog.variant) {
    case 'danger':
      return 'btn-danger';
    case 'warning':
      return 'bg-amber-600 text-white hover:bg-amber-700 focus:ring-amber-500';
    default:
      return 'btn-primary';
  }
});
</script>

<template>
  <TransitionRoot :show="uiStore.confirmDialog.open" as="template">
    <Dialog
      as="div"
      class="relative z-50"
      @close="uiStore.confirmDialog.onCancel"
    >
      <TransitionChild
        as="template"
        enter="ease-out duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="ease-in duration-200"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/50" />
      </TransitionChild>

      <div class="fixed inset-0 z-10 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4">
          <TransitionChild
            as="template"
            enter="ease-out duration-300"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="ease-in duration-200"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
              <div class="flex items-start gap-4">
                <div
                  class="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                  :class="iconClasses"
                >
                  <component :is="iconComponent" class="w-6 h-6" />
                </div>
                <div class="flex-1">
                  <DialogTitle class="text-lg font-semibold text-neutral-900">
                    {{ uiStore.confirmDialog.title }}
                  </DialogTitle>
                  <p class="mt-2 text-sm text-neutral-600">
                    {{ uiStore.confirmDialog.message }}
                  </p>
                </div>
              </div>

              <div class="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  class="btn-secondary"
                  @click="uiStore.confirmDialog.onCancel"
                >
                  {{ uiStore.confirmDialog.cancelText }}
                </button>
                <button
                  type="button"
                  class="btn"
                  :class="confirmButtonClasses"
                  @click="uiStore.confirmDialog.onConfirm"
                >
                  {{ uiStore.confirmDialog.confirmText }}
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>
