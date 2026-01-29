import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Toast, BreadcrumbItem } from '@/types';

export const useUIStore = defineStore('ui', () => {
  // State
  const sidebarOpen = ref(true);
  const sidebarCollapsed = ref(false);
  const darkMode = ref(false);
  const toasts = ref<Toast[]>([]);
  const breadcrumbs = ref<BreadcrumbItem[]>([]);
  const pageTitle = ref('');
  const loading = ref(false);
  const modalOpen = ref(false);
  const confirmDialog = ref<{
    open: boolean;
    title: string;
    message: string;
    confirmText: string;
    cancelText: string;
    onConfirm: () => void;
    onCancel: () => void;
    variant: 'danger' | 'warning' | 'info';
  }>({
    open: false,
    title: '',
    message: '',
    confirmText: 'Confirmar',
    cancelText: 'Cancelar',
    onConfirm: () => {},
    onCancel: () => {},
    variant: 'info',
  });

  // Getters
  const isMobile = computed(() => window.innerWidth < 768);

  // Actions
  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value;
  };

  const toggleSidebarCollapse = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  };

  const toggleDarkMode = () => {
    darkMode.value = !darkMode.value;
    document.documentElement.classList.toggle('dark', darkMode.value);
    localStorage.setItem('darkMode', darkMode.value.toString());
  };

  const setPageTitle = (title: string) => {
    pageTitle.value = title;
    document.title = `${title} | Inmobiliaria`;
  };

  const setBreadcrumbs = (items: BreadcrumbItem[]) => {
    breadcrumbs.value = items;
  };

  const setLoading = (value: boolean) => {
    loading.value = value;
  };

  // Toast notifications
  const showToast = (toast: Omit<Toast, 'id'>) => {
    const id = Date.now().toString();
    const newToast: Toast = {
      id,
      duration: 5000,
      ...toast,
    };

    toasts.value.push(newToast);

    // Auto-remove after duration
    if (newToast.duration) {
      setTimeout(() => {
        removeToast(id);
      }, newToast.duration);
    }
  };

  const removeToast = (id: string) => {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      toasts.value.splice(index, 1);
    }
  };

  // Convenience methods for toasts
  const showSuccess = (title: string, message?: string) => {
    showToast({ type: 'success', title, message });
  };

  const showError = (title: string, message?: string) => {
    showToast({ type: 'error', title, message });
  };

  const showWarning = (title: string, message?: string) => {
    showToast({ type: 'warning', title, message });
  };

  const showInfo = (title: string, message?: string) => {
    showToast({ type: 'info', title, message });
  };

  // Confirm dialog
  const showConfirm = (options: {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'warning' | 'info';
  }): Promise<boolean> => {
    return new Promise((resolve) => {
      confirmDialog.value = {
        open: true,
        title: options.title,
        message: options.message,
        confirmText: options.confirmText || 'Confirmar',
        cancelText: options.cancelText || 'Cancelar',
        variant: options.variant || 'info',
        onConfirm: () => {
          confirmDialog.value.open = false;
          resolve(true);
        },
        onCancel: () => {
          confirmDialog.value.open = false;
          resolve(false);
        },
      };
    });
  };

  // Initialize dark mode from localStorage
  const initializeDarkMode = () => {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      darkMode.value = true;
      document.documentElement.classList.add('dark');
    }
  };

  return {
    // State
    sidebarOpen,
    sidebarCollapsed,
    darkMode,
    toasts,
    breadcrumbs,
    pageTitle,
    loading,
    modalOpen,
    confirmDialog,
    // Getters
    isMobile,
    // Actions
    toggleSidebar,
    toggleSidebarCollapse,
    toggleDarkMode,
    setPageTitle,
    setBreadcrumbs,
    setLoading,
    showToast,
    removeToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm,
    initializeDarkMode,
  };
});
