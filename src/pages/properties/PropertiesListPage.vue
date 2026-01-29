<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { propertiesService } from '@/services/properties.service';
import type { Property, PropertyType, PropertyStatus, OperationType } from '@/types';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  BuildingOfficeIcon,
  MapPinIcon,
} from '@heroicons/vue/24/outline';

const router = useRouter();
const uiStore = useUIStore();

// State
const properties = ref<Property[]>([]);
const loading = ref(true);
const search = ref('');
const filters = ref({
  type: '' as PropertyType | '',
  status: '' as PropertyStatus | '',
  operationType: '' as OperationType | '',
});
const pagination = ref({
  page: 1,
  limit: 12,
  total: 0,
  totalPages: 1,
});

// Options
const typeOptions = [
  { value: '', label: 'Todos los tipos' },
  { value: 'HOUSE', label: 'Casa' },
  { value: 'APARTMENT', label: 'Departamento' },
  { value: 'LAND', label: 'Terreno' },
  { value: 'OFFICE', label: 'Oficina' },
  { value: 'COMMERCIAL', label: 'Local Comercial' },
  { value: 'WAREHOUSE', label: 'Bodega' },
];

const statusOptions = [
  { value: '', label: 'Todos los estados' },
  { value: 'DRAFT', label: 'Borrador' },
  { value: 'AVAILABLE', label: 'Disponible' },
  { value: 'RESERVED', label: 'Reservada' },
  { value: 'SOLD', label: 'Vendida' },
  { value: 'RENTED', label: 'Rentada' },
];

const operationOptions = [
  { value: '', label: 'Todas las operaciones' },
  { value: 'SALE', label: 'Venta' },
  { value: 'RENT', label: 'Renta' },
  { value: 'BOTH', label: 'Venta y Renta' },
];

// Computed
const filteredProperties = computed(() => {
  let result = properties.value;

  if (search.value) {
    const searchLower = search.value.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(searchLower) ||
        p.code.toLowerCase().includes(searchLower) ||
        p.city.toLowerCase().includes(searchLower)
    );
  }

  return result;
});

// Methods
const fetchProperties = async () => {
  loading.value = true;
  try {
    const response = await propertiesService.getAll({
      page: pagination.value.page,
      limit: pagination.value.limit,
      type: filters.value.type || undefined,
      status: filters.value.status || undefined,
      operationType: filters.value.operationType || undefined,
      search: search.value || undefined,
    });
    properties.value = response.data;
    pagination.value.total = response.meta.total || 0;
    pagination.value.totalPages = response.meta.totalPages || 1;
  } catch (error) {
    uiStore.showError('Error', 'No se pudieron cargar las propiedades');
    // Demo data for testing
    properties.value = [
      {
        id: '1',
        code: 'PROP-2024-0001',
        title: 'Casa en Polanco con jardín',
        type: 'HOUSE',
        status: 'AVAILABLE',
        operationType: 'SALE',
        salePrice: 12500000,
        currency: 'MXN',
        address: 'Av. Presidente Masaryk 456',
        city: 'Ciudad de México',
        state: 'CDMX',
        country: 'MX',
        bedrooms: 4,
        bathrooms: 3.5,
        totalArea: 450,
        images: [{ id: '1', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400', isPrimary: true, order: 1 }],
        slug: 'casa-polanco',
        isFeatured: true,
        viewCount: 120,
        ownerId: '1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        code: 'PROP-2024-0002',
        title: 'Departamento en Santa Fe',
        type: 'APARTMENT',
        status: 'AVAILABLE',
        operationType: 'BOTH',
        salePrice: 6800000,
        rentPrice: 35000,
        currency: 'MXN',
        address: 'Av. Santa Fe 123',
        city: 'Ciudad de México',
        state: 'CDMX',
        country: 'MX',
        bedrooms: 2,
        bathrooms: 2,
        totalArea: 120,
        images: [{ id: '2', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400', isPrimary: true, order: 1 }],
        slug: 'depto-santa-fe',
        isFeatured: false,
        viewCount: 85,
        ownerId: '2',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '3',
        code: 'PROP-2024-0003',
        title: 'Oficina en Reforma',
        type: 'OFFICE',
        status: 'RENTED',
        operationType: 'RENT',
        rentPrice: 85000,
        currency: 'MXN',
        address: 'Paseo de la Reforma 505',
        city: 'Ciudad de México',
        state: 'CDMX',
        country: 'MX',
        totalArea: 200,
        images: [{ id: '3', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400', isPrimary: true, order: 1 }],
        slug: 'oficina-reforma',
        isFeatured: false,
        viewCount: 45,
        ownerId: '2',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ] as Property[];
  } finally {
    loading.value = false;
  }
};

const handleDelete = async (property: Property) => {
  const confirmed = await uiStore.showConfirm({
    title: 'Eliminar propiedad',
    message: `¿Estás seguro de eliminar "${property.title}"? Esta acción no se puede deshacer.`,
    confirmText: 'Eliminar',
    variant: 'danger',
  });

  if (confirmed) {
    try {
      await propertiesService.delete(property.id);
      uiStore.showSuccess('Propiedad eliminada', 'La propiedad se eliminó correctamente');
      fetchProperties();
    } catch (error) {
      uiStore.showError('Error', 'No se pudo eliminar la propiedad');
    }
  }
};

const formatPrice = (price?: number, currency = 'MXN') => {
  if (!price) return '-';
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
};

const getStatusBadge = (status: PropertyStatus) => {
  const badges: Record<PropertyStatus, string> = {
    DRAFT: 'badge-neutral',
    AVAILABLE: 'badge-success',
    RESERVED: 'badge-warning',
    SOLD: 'badge-info',
    RENTED: 'badge-info',
    INACTIVE: 'badge-neutral',
  };
  return badges[status] || 'badge-neutral';
};

const getStatusLabel = (status: PropertyStatus) => {
  const labels: Record<PropertyStatus, string> = {
    DRAFT: 'Borrador',
    AVAILABLE: 'Disponible',
    RESERVED: 'Reservada',
    SOLD: 'Vendida',
    RENTED: 'Rentada',
    INACTIVE: 'Inactiva',
  };
  return labels[status] || status;
};

const getTypeLabel = (type: PropertyType) => {
  const labels: Record<PropertyType, string> = {
    HOUSE: 'Casa',
    APARTMENT: 'Departamento',
    LAND: 'Terreno',
    OFFICE: 'Oficina',
    COMMERCIAL: 'Local',
    WAREHOUSE: 'Bodega',
    OTHER: 'Otro',
  };
  return labels[type] || type;
};

onMounted(() => {
  uiStore.setPageTitle('Propiedades');
  uiStore.setBreadcrumbs([
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Propiedades' },
  ]);
  fetchProperties();
});
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-neutral-900">Propiedades</h1>
        <p class="text-neutral-500 mt-1">Gestiona tu catálogo de propiedades</p>
      </div>
      <router-link to="/properties/new" class="btn-primary">
        <PlusIcon class="w-5 h-5 mr-2" />
        Nueva Propiedad
      </router-link>
    </div>

    <!-- Filters -->
    <div class="card">
      <div class="p-4">
        <div class="flex flex-col lg:flex-row gap-4">
          <!-- Search -->
          <div class="flex-1">
            <div class="relative">
              <MagnifyingGlassIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                v-model="search"
                type="text"
                placeholder="Buscar por título, código o ciudad..."
                class="input pl-10"
                @input="fetchProperties"
              />
            </div>
          </div>

          <!-- Type filter -->
          <select v-model="filters.type" class="input w-full lg:w-48" @change="fetchProperties">
            <option v-for="option in typeOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>

          <!-- Status filter -->
          <select v-model="filters.status" class="input w-full lg:w-48" @change="fetchProperties">
            <option v-for="option in statusOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>

          <!-- Operation filter -->
          <select v-model="filters.operationType" class="input w-full lg:w-48" @change="fetchProperties">
            <option v-for="option in operationOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Properties Grid -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="card animate-pulse">
        <div class="h-48 bg-neutral-200 rounded-t-xl"></div>
        <div class="p-4 space-y-3">
          <div class="h-4 bg-neutral-200 rounded w-3/4"></div>
          <div class="h-4 bg-neutral-200 rounded w-1/2"></div>
          <div class="h-6 bg-neutral-200 rounded w-1/3"></div>
        </div>
      </div>
    </div>

    <div v-else-if="filteredProperties.length === 0" class="card p-12 text-center">
      <BuildingOfficeIcon class="w-16 h-16 text-neutral-300 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-neutral-900 mb-2">No hay propiedades</h3>
      <p class="text-neutral-500 mb-6">Comienza agregando tu primera propiedad</p>
      <router-link to="/properties/new" class="btn-primary">
        <PlusIcon class="w-5 h-5 mr-2" />
        Nueva Propiedad
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="property in filteredProperties"
        :key="property.id"
        class="card overflow-hidden hover:shadow-lg transition-shadow group"
      >
        <!-- Image -->
        <div class="relative h-48 bg-neutral-100">
          <img
            v-if="property.images?.[0]"
            :src="property.images[0].url"
            :alt="property.title"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <BuildingOfficeIcon class="w-16 h-16 text-neutral-300" />
          </div>

          <!-- Status badge -->
          <span
            class="absolute top-3 left-3"
            :class="getStatusBadge(property.status)"
          >
            {{ getStatusLabel(property.status) }}
          </span>

          <!-- Actions overlay -->
          <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <router-link :to="`/properties/${property.id}`" class="btn bg-white text-neutral-900 hover:bg-neutral-100">
              <EyeIcon class="w-4 h-4" />
            </router-link>
            <router-link :to="`/properties/${property.id}/edit`" class="btn bg-white text-neutral-900 hover:bg-neutral-100">
              <PencilIcon class="w-4 h-4" />
            </router-link>
            <button @click="handleDelete(property)" class="btn bg-white text-red-600 hover:bg-red-50">
              <TrashIcon class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Content -->
        <div class="p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <span class="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
              {{ getTypeLabel(property.type) }}
            </span>
            <span class="text-xs text-neutral-500">{{ property.code }}</span>
          </div>

          <h3 class="font-semibold text-neutral-900 mb-1 line-clamp-1">
            {{ property.title }}
          </h3>

          <div class="flex items-center text-sm text-neutral-500 mb-3">
            <MapPinIcon class="w-4 h-4 mr-1" />
            {{ property.city }}, {{ property.state }}
          </div>

          <!-- Details -->
          <div class="flex items-center gap-4 text-sm text-neutral-600 mb-3">
            <span v-if="property.bedrooms">{{ property.bedrooms }} rec</span>
            <span v-if="property.bathrooms">{{ property.bathrooms }} baños</span>
            <span v-if="property.totalArea">{{ property.totalArea }} m²</span>
          </div>

          <!-- Price -->
          <div class="pt-3 border-t border-neutral-100">
            <div v-if="property.operationType === 'SALE' || property.operationType === 'BOTH'" class="text-lg font-bold text-primary-600">
              {{ formatPrice(property.salePrice) }}
            </div>
            <div v-if="property.operationType === 'RENT' || property.operationType === 'BOTH'" class="text-sm text-neutral-600">
              {{ formatPrice(property.rentPrice) }}/mes
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="pagination.totalPages > 1" class="flex items-center justify-center gap-2">
      <button
        class="btn-secondary"
        :disabled="pagination.page === 1"
        @click="pagination.page--; fetchProperties()"
      >
        Anterior
      </button>
      <span class="text-sm text-neutral-600">
        Página {{ pagination.page }} de {{ pagination.totalPages }}
      </span>
      <button
        class="btn-secondary"
        :disabled="pagination.page === pagination.totalPages"
        @click="pagination.page++; fetchProperties()"
      >
        Siguiente
      </button>
    </div>
  </div>
</template>
