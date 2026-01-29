<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { useAuthStore } from '@/stores/auth.store';
import {
  Bars3Icon,
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/vue/24/outline';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue';

const router = useRouter();
const uiStore = useUIStore();
const authStore = useAuthStore();

const searchQuery = ref('');

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // Implement global search
    console.log('Search:', searchQuery.value);
  }
};

const handleLogout = async () => {
  await authStore.logout();
};

const navigateToProfile = () => {
  router.push('/settings');
};
</script>

<template>
  <header class="sticky top-0 z-30 bg-white border-b border-neutral-200">
    <div class="flex items-center justify-between h-16 px-4 lg:px-6">
      <!-- Left: Menu button + Search -->
      <div class="flex items-center gap-4">
        <!-- Mobile menu button -->
        <button
          class="lg:hidden p-2 rounded-lg hover:bg-neutral-100 text-neutral-600"
          @click="uiStore.toggleSidebar()"
        >
          <Bars3Icon class="w-6 h-6" />
        </button>

        <!-- Search -->
        <div class="hidden sm:flex items-center">
          <div class="relative">
            <MagnifyingGlassIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar propiedades, clientes..."
              class="input pl-10 w-64 lg:w-80"
              @keyup.enter="handleSearch"
            />
          </div>
        </div>
      </div>

      <!-- Right: Notifications + User menu -->
      <div class="flex items-center gap-3">
        <!-- Mobile search button -->
        <button class="sm:hidden p-2 rounded-lg hover:bg-neutral-100 text-neutral-600">
          <MagnifyingGlassIcon class="w-5 h-5" />
        </button>

        <!-- Notifications -->
        <button class="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-600">
          <BellIcon class="w-5 h-5" />
          <span class="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
        </button>

        <!-- User menu -->
        <Menu as="div" class="relative">
          <MenuButton class="flex items-center gap-2 p-1.5 rounded-lg hover:bg-neutral-100 transition-colors">
            <div class="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center">
              <span class="text-sm font-medium">
                {{ authStore.user?.firstName?.[0] }}{{ authStore.user?.lastName?.[0] }}
              </span>
            </div>
            <div class="hidden md:block text-left">
              <p class="text-sm font-medium text-neutral-900">{{ authStore.fullName }}</p>
              <p class="text-xs text-neutral-500 capitalize">{{ authStore.user?.role?.displayName }}</p>
            </div>
            <ChevronDownIcon class="hidden md:block w-4 h-4 text-neutral-400" />
          </MenuButton>

          <transition
            enter-active-class="transition duration-100 ease-out"
            enter-from-class="transform scale-95 opacity-0"
            enter-to-class="transform scale-100 opacity-100"
            leave-active-class="transition duration-75 ease-in"
            leave-from-class="transform scale-100 opacity-100"
            leave-to-class="transform scale-95 opacity-0"
          >
            <MenuItems class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-neutral-200 py-1 focus:outline-none">
              <div class="px-4 py-3 border-b border-neutral-100">
                <p class="text-sm font-medium text-neutral-900">{{ authStore.fullName }}</p>
                <p class="text-xs text-neutral-500">{{ authStore.user?.email }}</p>
              </div>

              <MenuItem v-slot="{ active }">
                <button
                  @click="navigateToProfile"
                  class="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-700"
                  :class="{ 'bg-neutral-50': active }"
                >
                  <UserCircleIcon class="w-5 h-5" />
                  Mi Perfil
                </button>
              </MenuItem>

              <MenuItem v-slot="{ active }">
                <button
                  @click="navigateToProfile"
                  class="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-700"
                  :class="{ 'bg-neutral-50': active }"
                >
                  <Cog6ToothIcon class="w-5 h-5" />
                  Configuración
                </button>
              </MenuItem>

              <div class="border-t border-neutral-100 my-1"></div>

              <MenuItem v-slot="{ active }">
                <button
                  @click="handleLogout"
                  class="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600"
                  :class="{ 'bg-red-50': active }"
                >
                  <ArrowRightOnRectangleIcon class="w-5 h-5" />
                  Cerrar Sesión
                </button>
              </MenuItem>
            </MenuItems>
          </transition>
        </Menu>
      </div>
    </div>

    <!-- Breadcrumbs -->
    <div v-if="uiStore.breadcrumbs.length > 0" class="px-4 lg:px-6 py-2 border-t border-neutral-100 bg-neutral-50">
      <nav class="flex items-center gap-2 text-sm">
        <template v-for="(item, index) in uiStore.breadcrumbs" :key="index">
          <router-link
            v-if="item.path"
            :to="item.path"
            class="text-neutral-500 hover:text-primary-600"
          >
            {{ item.label }}
          </router-link>
          <span v-else class="text-neutral-900 font-medium">{{ item.label }}</span>
          <span v-if="index < uiStore.breadcrumbs.length - 1" class="text-neutral-300">/</span>
        </template>
      </nav>
    </div>
  </header>
</template>
