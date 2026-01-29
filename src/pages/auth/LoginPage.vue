<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { useUIStore } from '@/stores/ui.store';
import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline';

const router = useRouter();
const authStore = useAuthStore();
const uiStore = useUIStore();

const form = reactive({
  email: '',
  password: '',
  remember: false,
});

const showPassword = ref(false);
const loading = ref(false);
const errors = reactive({
  email: '',
  password: '',
  general: '',
});

const validateForm = (): boolean => {
  errors.email = '';
  errors.password = '';
  errors.general = '';

  let isValid = true;

  if (!form.email) {
    errors.email = 'El correo electrónico es requerido';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Ingresa un correo electrónico válido';
    isValid = false;
  }

  if (!form.password) {
    errors.password = 'La contraseña es requerida';
    isValid = false;
  } else if (form.password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres';
    isValid = false;
  }

  return isValid;
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  loading.value = true;
  errors.general = '';

  try {
    await authStore.login({
      email: form.email,
      password: form.password,
    });

    uiStore.showSuccess('Bienvenido', 'Has iniciado sesión correctamente');
  } catch (error: any) {
    errors.general = error.message || 'Error al iniciar sesión. Verifica tus credenciales.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold text-neutral-900 mb-2">Bienvenido</h2>
    <p class="text-neutral-500 mb-8">Ingresa tus credenciales para continuar</p>

    <form @submit.prevent="handleSubmit" class="space-y-5">
      <!-- General error -->
      <div v-if="errors.general" class="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p class="text-sm text-red-600">{{ errors.general }}</p>
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="label">Correo electrónico</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="input"
          :class="{ 'input-error': errors.email }"
          placeholder="tu@email.com"
          autocomplete="email"
        />
        <p v-if="errors.email" class="error-text">{{ errors.email }}</p>
      </div>

      <!-- Password -->
      <div>
        <div class="flex items-center justify-between mb-1">
          <label for="password" class="label mb-0">Contraseña</label>
          <router-link to="/auth/forgot-password" class="text-sm text-primary-600 hover:text-primary-700">
            ¿Olvidaste tu contraseña?
          </router-link>
        </div>
        <div class="relative">
          <input
            id="password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            class="input pr-10"
            :class="{ 'input-error': errors.password }"
            placeholder="••••••••"
            autocomplete="current-password"
          />
          <button
            type="button"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            @click="showPassword = !showPassword"
          >
            <EyeSlashIcon v-if="showPassword" class="w-5 h-5" />
            <EyeIcon v-else class="w-5 h-5" />
          </button>
        </div>
        <p v-if="errors.password" class="error-text">{{ errors.password }}</p>
      </div>

      <!-- Remember me -->
      <div class="flex items-center gap-2">
        <input
          id="remember"
          v-model="form.remember"
          type="checkbox"
          class="w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
        />
        <label for="remember" class="text-sm text-neutral-600">Recordar sesión</label>
      </div>

      <!-- Submit -->
      <button
        type="submit"
        class="btn-primary w-full py-3"
        :disabled="loading"
      >
        <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
      </button>
    </form>

    <!-- Demo credentials -->
    <div class="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-100">
      <p class="text-xs font-medium text-primary-700 mb-2">Credenciales de prueba:</p>
      <p class="text-xs text-primary-600">Email: admin@demo-inmobiliaria.com</p>
      <p class="text-xs text-primary-600">Password: Admin123!</p>
    </div>
  </div>
</template>
