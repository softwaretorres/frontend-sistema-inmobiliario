<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { useAuthStore } from '@/stores/auth.store';
import {
  HomeIcon,
  BuildingOfficeIcon,
  UsersIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  Cog6ToothIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  XMarkIcon,
  UserIcon,
} from '@heroicons/vue/24/outline';

const route = useRoute();
const router = useRouter();
const uiStore = useUIStore();
const authStore = useAuthStore();

interface NavItem {
  name: string;
  label: string;
  icon: any;
  path: string;
  permission?: string;
}

const navItems: NavItem[] = [
  { name: 'dashboard', label: 'Dashboard', icon: HomeIcon, path: '/dashboard' },
  { name: 'properties', label: 'Propiedades', icon: BuildingOfficeIcon, path: '/properties', permission: 'read:Property' },
  { name: 'owners', label: 'Propietarios', icon: UserIcon, path: '/owners', permission: 'read:Owner' },
  { name: 'clients', label: 'Clientes', icon: UserGroupIcon, path: '/clients', permission: 'read:Client' },
  { name: 'transactions', label: 'Transacciones', icon: CurrencyDollarIcon, path: '/transactions', permission: 'read:Transaction' },
  { name: 'users', label: 'Usuarios', icon: UsersIcon, path: '/users', permission: 'read:User' },
];

const bottomNavItems: NavItem[] = [
  { name: 'settings', label: 'Configuración', icon: Cog6ToothIcon, path: '/settings' },
];

const filteredNavItems = computed(() => {
  return navItems.filter((item) => {
    if (!item.permission) return true;
    return authStore.can(item.permission);
  });
});

const isActive = (path: string) => {
  return route.path.startsWith(path);
};

const navigateTo = (path: string) => {
  router.push(path);
  // Close sidebar on mobile
  if (window.innerWidth < 1024) {
    uiStore.sidebarOpen = false;
  }
};

const sidebarClasses = computed(() => ({
  'translate-x-0': uiStore.sidebarOpen,
  '-translate-x-full': !uiStore.sidebarOpen,
  'w-64': !uiStore.sidebarCollapsed,
  'w-20': uiStore.sidebarCollapsed,
}));
</script>

<template>
  <!-- Overlay for mobile -->
  <div
    v-if="uiStore.sidebarOpen"
    class="fixed inset-0 bg-black/50 z-40 lg:hidden"
    @click="uiStore.sidebarOpen = false"
  ></div>

  <!-- Sidebar -->
  <aside
    class="fixed top-0 left-0 z-50 h-screen bg-white border-r border-neutral-200 transition-all duration-300 flex flex-col"
    :class="sidebarClasses"
  >
    <!-- Header -->
    <div class="flex items-center justify-between h-16 px-4 border-b border-neutral-100">
      <div class="flex items-center gap-3" v-if="!uiStore.sidebarCollapsed">
        <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <span class="font-display font-bold text-lg text-neutral-900">Inmobiliaria</span>
      </div>
      <div v-else class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center mx-auto">
        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </div>

      <!-- Close button (mobile) -->
      <button
        class="lg:hidden p-2 rounded-lg hover:bg-neutral-100"
        @click="uiStore.sidebarOpen = false"
      >
        <XMarkIcon class="w-5 h-5" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
      <button
        v-for="item in filteredNavItems"
        :key="item.name"
        @click="navigateTo(item.path)"
        class="sidebar-link w-full"
        :class="{ 'active': isActive(item.path) }"
        :title="uiStore.sidebarCollapsed ? item.label : ''"
      >
        <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
        <span v-if="!uiStore.sidebarCollapsed">{{ item.label }}</span>
      </button>
    </nav>

    <!-- Bottom section -->
    <div class="px-3 py-4 border-t border-neutral-100">
      <button
        v-for="item in bottomNavItems"
        :key="item.name"
        @click="navigateTo(item.path)"
        class="sidebar-link w-full"
        :class="{ 'active': isActive(item.path) }"
        :title="uiStore.sidebarCollapsed ? item.label : ''"
      >
        <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
        <span v-if="!uiStore.sidebarCollapsed">{{ item.label }}</span>
      </button>

      <!-- Collapse toggle (desktop only) -->
      <button
        class="hidden lg:flex sidebar-link w-full mt-2"
        @click="uiStore.toggleSidebarCollapse()"
      >
        <ChevronDoubleLeftIcon v-if="!uiStore.sidebarCollapsed" class="w-5 h-5" />
        <ChevronDoubleRightIcon v-else class="w-5 h-5" />
        <span v-if="!uiStore.sidebarCollapsed">Colapsar</span>
      </button>
    </div>
  </aside>
</template>
