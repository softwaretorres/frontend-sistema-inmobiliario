<script setup lang="ts">
// Auth layout - Simple centered layout for login/register pages
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 via-white to-mint-50 flex items-center justify-center p-4">
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary-100 rounded-full opacity-50 blur-3xl"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-mint-100 rounded-full opacity-50 blur-3xl"></div>
    </div>

    <!-- Content -->
    <div class="relative w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl shadow-lg mb-4">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <h1 class="text-2xl font-display font-bold text-neutral-900">Inmobiliaria</h1>
        <p class="text-neutral-500 mt-1">Sistema de Gestión Inmobiliaria</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-soft p-8">
        <router-view />
      </div>

      <!-- Footer -->
      <p class="text-center text-sm text-neutral-400 mt-6">
        &copy; {{ new Date().getFullYear() }} Inmobiliaria. Todos los derechos reservados.
      </p>
    </div>
  </div>
</template>
