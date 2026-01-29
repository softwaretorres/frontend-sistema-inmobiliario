<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import {
  ArrowLeftIcon,
  PencilIcon,
  MapPinIcon,
  HomeIcon,
  CurrencyDollarIcon,
  PhoneIcon,
  EnvelopeIcon,
} from '@heroicons/vue/24/outline';

const route = useRoute();
const router = useRouter();
const uiStore = useUIStore();

const property = ref<any>(null);
const loading = ref(true);

onMounted(async () => {
  uiStore.setPageTitle('Detalle de Propiedad');
  uiStore.setBreadcrumbs([
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Propiedades', path: '/properties' },
    { label: 'Detalle' },
  ]);

  // Simulated data
  property.value = {
    id: route.params.id,
    code: 'PROP-2024-0001',
    title: 'Casa en Polanco con jardín',
    description: 'Hermosa casa de 3 niveles con acabados de lujo, jardín amplio y alberca. Ubicada en una de las mejores zonas de Polanco.',
    type: 'HOUSE',
    status: 'AVAILABLE',
    operationType: 'SALE',
    salePrice: 12500000,
    currency: 'MXN',
    address: 'Av. Presidente Masaryk 456',
    neighborhood: 'Polanco',
    city: 'Ciudad de México',
    state: 'CDMX',
    country: 'MX',
    zipCode: '11560',
    bedrooms: 4,
    bathrooms: 3.5,
    parkingSpaces: 3,
    totalArea: 450,
    builtArea: 350,
    lotArea: 450,
    yearBuilt: 2018,
    images: [
      { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800' },
      { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800' },
    ],
    owner: {
      firstName: 'Carlos',
      lastName: 'Rodríguez',
      email: 'carlos@email.com',
      phone: '+52 55 1234 5678',
    },
  };
  loading.value = false;
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(price);
};
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <ArrowLeftIcon class="w-5 h-5" />
      </button>
      <div class="flex-1">
        <h1 class="text-2xl font-bold text-neutral-900">{{ property?.title }}</h1>
        <p class="text-neutral-500">{{ property?.code }}</p>
      </div>
      <router-link :to="`/properties/${route.params.id}/edit`" class="btn-primary">
        <PencilIcon class="w-5 h-5 mr-2" />
        Editar
      </router-link>
    </div>

    <div v-if="loading" class="animate-pulse space-y-4">
      <div class="h-96 bg-neutral-200 rounded-xl"></div>
      <div class="h-8 bg-neutral-200 rounded w-1/2"></div>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Images -->
        <div class="card overflow-hidden">
          <img
            :src="property.images[0]?.url"
            :alt="property.title"
            class="w-full h-96 object-cover"
          />
        </div>

        <!-- Description -->
        <div class="card">
          <div class="card-header">
            <h3 class="font-semibold">Descripción</h3>
          </div>
          <div class="card-body">
            <p class="text-neutral-600">{{ property.description }}</p>
          </div>
        </div>

        <!-- Features -->
        <div class="card">
          <div class="card-header">
            <h3 class="font-semibold">Características</h3>
          </div>
          <div class="card-body">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div class="text-center p-4 bg-neutral-50 rounded-lg">
                <p class="text-2xl font-bold text-primary-600">{{ property.bedrooms }}</p>
                <p class="text-sm text-neutral-500">Recámaras</p>
              </div>
              <div class="text-center p-4 bg-neutral-50 rounded-lg">
                <p class="text-2xl font-bold text-primary-600">{{ property.bathrooms }}</p>
                <p class="text-sm text-neutral-500">Baños</p>
              </div>
              <div class="text-center p-4 bg-neutral-50 rounded-lg">
                <p class="text-2xl font-bold text-primary-600">{{ property.parkingSpaces }}</p>
                <p class="text-sm text-neutral-500">Estacionamientos</p>
              </div>
              <div class="text-center p-4 bg-neutral-50 rounded-lg">
                <p class="text-2xl font-bold text-primary-600">{{ property.totalArea }}</p>
                <p class="text-sm text-neutral-500">m² totales</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Price -->
        <div class="card">
          <div class="card-body">
            <p class="text-sm text-neutral-500 mb-1">Precio de venta</p>
            <p class="text-3xl font-bold text-primary-600">{{ formatPrice(property.salePrice) }}</p>
            <span class="badge-success mt-2">Disponible</span>
          </div>
        </div>

        <!-- Location -->
        <div class="card">
          <div class="card-header">
            <h3 class="font-semibold flex items-center gap-2">
              <MapPinIcon class="w-5 h-5" />
              Ubicación
            </h3>
          </div>
          <div class="card-body">
            <p class="text-neutral-600">{{ property.address }}</p>
            <p class="text-neutral-500 text-sm">{{ property.neighborhood }}, {{ property.city }}</p>
            <p class="text-neutral-500 text-sm">{{ property.state }}, {{ property.country }}</p>
          </div>
        </div>

        <!-- Owner -->
        <div class="card">
          <div class="card-header">
            <h3 class="font-semibold">Propietario</h3>
          </div>
          <div class="card-body space-y-3">
            <p class="font-medium">{{ property.owner.firstName }} {{ property.owner.lastName }}</p>
            <div class="flex items-center gap-2 text-sm text-neutral-600">
              <PhoneIcon class="w-4 h-4" />
              {{ property.owner.phone }}
            </div>
            <div class="flex items-center gap-2 text-sm text-neutral-600">
              <EnvelopeIcon class="w-4 h-4" />
              {{ property.owner.email }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
