<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';

const router = useRouter();

const form = reactive({
  email: '',
});

const loading = ref(false);
const sent = ref(false);
const error = ref('');

const handleSubmit = async () => {
  if (!form.email) {
    error.value = 'El correo electrónico es requerido';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    // TODO: Implement forgot password API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    sent.value = true;
  } catch (err: any) {
    error.value = err.message || 'Error al enviar el correo';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div>
    <!-- Back button -->
    <button
      @click="router.push('/auth/login')"
      class="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700 mb-6"
    >
      <ArrowLeftIcon class="w-4 h-4" />
      Volver al login
    </button>

    <template v-if="!sent">
      <h2 class="text-2xl font-bold text-neutral-900 mb-2">Recuperar contraseña</h2>
      <p class="text-neutral-500 mb-8">
        Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
      </p>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <!-- Error -->
        <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-600">{{ error }}</p>
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="label">Correo electrónico</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            class="input"
            placeholder="tu@email.com"
            autocomplete="email"
          />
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
          {{ loading ? 'Enviando...' : 'Enviar enlace' }}
        </button>
      </form>
    </template>

    <template v-else>
      <div class="text-center">
        <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-neutral-900 mb-2">Revisa tu correo</h2>
        <p class="text-neutral-500 mb-6">
          Hemos enviado un enlace de recuperación a <strong>{{ form.email }}</strong>
        </p>
        <button
          @click="router.push('/auth/login')"
          class="btn-primary"
        >
          Volver al login
        </button>
      </div>
    </template>
  </div>
</template>
