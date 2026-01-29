<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { useAuthStore } from '@/stores/auth.store';
import {
  BuildingOfficeIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  PlusIcon,
  EyeIcon,
} from '@heroicons/vue/24/outline';
import { Line, Doughnut } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const router = useRouter();
const uiStore = useUIStore();
const authStore = useAuthStore();

// Stats
const stats = ref([
  {
    label: 'Propiedades',
    value: '124',
    change: 12,
    icon: BuildingOfficeIcon,
    color: 'primary',
    path: '/properties',
  },
  {
    label: 'Clientes Activos',
    value: '48',
    change: 8,
    icon: UserGroupIcon,
    color: 'blue',
    path: '/clients',
  },
  {
    label: 'Transacciones',
    value: '16',
    change: -3,
    icon: CurrencyDollarIcon,
    color: 'amber',
    path: '/transactions',
  },
  {
    label: 'Ingresos del Mes',
    value: '$245,000',
    change: 18,
    icon: ArrowTrendingUpIcon,
    color: 'green',
    path: '/transactions',
  },
]);

// Recent properties
const recentProperties = ref([
  {
    id: '1',
    title: 'Casa en Polanco con jardín',
    type: 'Casa',
    status: 'Disponible',
    price: '$12,500,000',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
  },
  {
    id: '2',
    title: 'Departamento en Santa Fe',
    type: 'Departamento',
    status: 'Disponible',
    price: '$6,800,000',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
  },
  {
    id: '3',
    title: 'Oficina en Reforma',
    type: 'Oficina',
    status: 'Rentada',
    price: '$85,000/mes',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
  },
]);

// Recent clients
const recentClients = ref([
  { id: '1', name: 'Ana Martínez', status: 'Calificado', date: 'Hace 2 horas' },
  { id: '2', name: 'Roberto Sánchez', status: 'En negociación', date: 'Hace 5 horas' },
  { id: '3', name: 'María García', status: 'Nuevo', date: 'Ayer' },
  { id: '4', name: 'Carlos López', status: 'Contactado', date: 'Hace 2 días' },
]);

// Chart data
const salesChartData = ref({
  labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Ventas',
      data: [4, 6, 3, 8, 5, 9],
      borderColor: '#22c55e',
      backgroundColor: 'rgba(34, 197, 94, 0.1)',
      fill: true,
      tension: 0.4,
    },
    {
      label: 'Rentas',
      data: [2, 4, 5, 3, 6, 4],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4,
    },
  ],
});

const salesChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
    },
  },
};

const propertyTypeData = ref({
  labels: ['Casas', 'Departamentos', 'Oficinas', 'Locales', 'Terrenos'],
  datasets: [
    {
      data: [35, 30, 15, 12, 8],
      backgroundColor: [
        '#22c55e',
        '#3b82f6',
        '#f59e0b',
        '#8b5cf6',
        '#ec4899',
      ],
    },
  ],
});

const propertyTypeOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right' as const,
    },
  },
};

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    'Disponible': 'badge-success',
    'Rentada': 'badge-info',
    'Vendida': 'badge-neutral',
    'Nuevo': 'badge-info',
    'Contactado': 'badge-warning',
    'Calificado': 'badge-success',
    'En negociación': 'badge-warning',
  };
  return colors[status] || 'badge-neutral';
};

onMounted(() => {
  uiStore.setPageTitle('Dashboard');
  uiStore.setBreadcrumbs([{ label: 'Dashboard' }]);
});
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-neutral-900">
          Hola, {{ authStore.user?.firstName }} 👋
        </h1>
        <p class="text-neutral-500 mt-1">
          Aquí tienes un resumen de tu actividad
        </p>
      </div>
      <button @click="router.push('/properties/new')" class="btn-primary">
        <PlusIcon class="w-5 h-5 mr-2" />
        Nueva Propiedad
      </button>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="stat-card cursor-pointer hover:shadow-lg transition-shadow"
        @click="router.push(stat.path)"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="stat-value">{{ stat.value }}</p>
            <p class="stat-label">{{ stat.label }}</p>
          </div>
          <div
            class="w-12 h-12 rounded-xl flex items-center justify-center"
            :class="{
              'bg-primary-100 text-primary-600': stat.color === 'primary',
              'bg-blue-100 text-blue-600': stat.color === 'blue',
              'bg-amber-100 text-amber-600': stat.color === 'amber',
              'bg-green-100 text-green-600': stat.color === 'green',
            }"
          >
            <component :is="stat.icon" class="w-6 h-6" />
          </div>
        </div>
        <div class="stat-change" :class="stat.change >= 0 ? 'positive' : 'negative'">
          <component :is="stat.change >= 0 ? ArrowTrendingUpIcon : ArrowTrendingDownIcon" class="w-4 h-4 inline mr-1" />
          {{ Math.abs(stat.change) }}% vs mes anterior
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Sales Chart -->
      <div class="lg:col-span-2 card">
        <div class="card-header">
          <h3 class="font-semibold text-neutral-900">Transacciones por Mes</h3>
        </div>
        <div class="card-body">
          <div class="h-80">
            <Line :data="salesChartData" :options="salesChartOptions" />
          </div>
        </div>
      </div>

      <!-- Property Types -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold text-neutral-900">Tipos de Propiedad</h3>
        </div>
        <div class="card-body">
          <div class="h-80">
            <Doughnut :data="propertyTypeData" :options="propertyTypeOptions" />
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Recent Properties -->
      <div class="card">
        <div class="card-header flex items-center justify-between">
          <h3 class="font-semibold text-neutral-900">Propiedades Recientes</h3>
          <router-link to="/properties" class="text-sm text-primary-600 hover:text-primary-700">
            Ver todas
          </router-link>
        </div>
        <div class="divide-y divide-neutral-100">
          <div
            v-for="property in recentProperties"
            :key="property.id"
            class="p-4 flex items-center gap-4 hover:bg-neutral-50 cursor-pointer transition-colors"
            @click="router.push(`/properties/${property.id}`)"
          >
            <img
              :src="property.image"
              :alt="property.title"
              class="w-16 h-16 rounded-lg object-cover"
            />
            <div class="flex-1 min-w-0">
              <p class="font-medium text-neutral-900 truncate">{{ property.title }}</p>
              <p class="text-sm text-neutral-500">{{ property.type }}</p>
            </div>
            <div class="text-right">
              <p class="font-semibold text-neutral-900">{{ property.price }}</p>
              <span :class="getStatusColor(property.status)">{{ property.status }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Clients -->
      <div class="card">
        <div class="card-header flex items-center justify-between">
          <h3 class="font-semibold text-neutral-900">Clientes Recientes</h3>
          <router-link to="/clients" class="text-sm text-primary-600 hover:text-primary-700">
            Ver todos
          </router-link>
        </div>
        <div class="divide-y divide-neutral-100">
          <div
            v-for="client in recentClients"
            :key="client.id"
            class="p-4 flex items-center gap-4 hover:bg-neutral-50 cursor-pointer transition-colors"
            @click="router.push(`/clients/${client.id}`)"
          >
            <div class="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center">
              <span class="text-sm font-medium">{{ client.name.split(' ').map(n => n[0]).join('') }}</span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-medium text-neutral-900">{{ client.name }}</p>
              <p class="text-sm text-neutral-500">{{ client.date }}</p>
            </div>
            <span :class="getStatusColor(client.status)">{{ client.status }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
