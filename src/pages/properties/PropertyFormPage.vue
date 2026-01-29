<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUIStore } from '@/stores/ui.store';
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';

const route = useRoute();
const router = useRouter();
const uiStore = useUIStore();

const isEdit = computed(() => !!route.params.id);
const loading = ref(false);
const saving = ref(false);

const form = reactive({
  title: '',
  description: '',
  type: 'HOUSE',
  operationType: 'SALE',
  salePrice: null as number | null,
  rentPrice: null as number | null,
  currency: 'MXN',
  address: '',
  neighborhood: '',
  city: '',
  state: '',
  country: 'MX',
  zipCode: '',
  bedrooms: null as number | null,
  bathrooms: null as number | null,
  parkingSpaces: null as number | null,
  totalArea: null as number | null,
  builtArea: null as number | null,
  yearBuilt: null as number | null,
  ownerId: '',
});

const typeOptions = [
  { value: 'HOUSE', label: 'Casa' },
  { value: 'APARTMENT', label: 'Departamento' },
  { value: 'LAND', label: 'Terreno' },
  { value: 'OFFICE', label: 'Oficina' },
  { value: 'COMMERCIAL', label: 'Local Comercial' },
  { value: 'WAREHOUSE', label: 'Bodega' },
];

const operationOptions = [
  { value: 'SALE', label: 'Venta' },
  { value: 'RENT', label: 'Renta' },
  { value: 'BOTH', label: 'Venta y Renta' },
];

const handleSubmit = async () => {
  saving.value = true;
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    uiStore.showSuccess('Guardado', isEdit.value ? 'Propiedad actualizada' : 'Propiedad creada');
    router.push('/properties');
  } catch (error) {
    uiStore.showError('Error', 'No se pudo guardar la propiedad');
  } finally {
    saving.value = false;
  }
};

onMounted(() => {
  uiStore.setPageTitle(isEdit.value ? 'Editar Propiedad' : 'Nueva Propiedad');
  uiStore.setBreadcrumbs([
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Propiedades', path: '/properties' },
    { label: isEdit.value ? 'Editar' : 'Nueva' },
  ]);
});
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-6">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <ArrowLeftIcon class="w-5 h-5" />
      </button>
      <h1 class="text-2xl font-bold text-neutral-900">
        {{ isEdit ? 'Editar Propiedad' : 'Nueva Propiedad' }}
      </h1>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Basic Info -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold">Información Básica</h3>
        </div>
        <div class="card-body space-y-4">
          <div>
            <label class="label">Título *</label>
            <input v-model="form.title" type="text" class="input" placeholder="Ej: Casa en Polanco con jardín" required />
          </div>

          <div>
            <label class="label">Descripción</label>
            <textarea v-model="form.description" class="input" rows="4" placeholder="Describe la propiedad..."></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="label">Tipo de Propiedad *</label>
              <select v-model="form.type" class="input" required>
                <option v-for="opt in typeOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
              </select>
            </div>
            <div>
              <label class="label">Tipo de Operación *</label>
              <select v-model="form.operationType" class="input" required>
                <option v-for="opt in operationOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Pricing -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold">Precios</h3>
        </div>
        <div class="card-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-if="form.operationType === 'SALE' || form.operationType === 'BOTH'">
              <label class="label">Precio de Venta</label>
              <input v-model.number="form.salePrice" type="number" class="input" placeholder="0" />
            </div>
            <div v-if="form.operationType === 'RENT' || form.operationType === 'BOTH'">
              <label class="label">Precio de Renta (mensual)</label>
              <input v-model.number="form.rentPrice" type="number" class="input" placeholder="0" />
            </div>
          </div>
        </div>
      </div>

      <!-- Location -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold">Ubicación</h3>
        </div>
        <div class="card-body space-y-4">
          <div>
            <label class="label">Dirección *</label>
            <input v-model="form.address" type="text" class="input" placeholder="Calle y número" required />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="label">Colonia</label>
              <input v-model="form.neighborhood" type="text" class="input" />
            </div>
            <div>
              <label class="label">Ciudad *</label>
              <input v-model="form.city" type="text" class="input" required />
            </div>
            <div>
              <label class="label">Estado *</label>
              <input v-model="form.state" type="text" class="input" required />
            </div>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold">Características</h3>
        </div>
        <div class="card-body">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label class="label">Recámaras</label>
              <input v-model.number="form.bedrooms" type="number" class="input" min="0" />
            </div>
            <div>
              <label class="label">Baños</label>
              <input v-model.number="form.bathrooms" type="number" class="input" min="0" step="0.5" />
            </div>
            <div>
              <label class="label">Estacionamientos</label>
              <input v-model.number="form.parkingSpaces" type="number" class="input" min="0" />
            </div>
            <div>
              <label class="label">Área Total (m²)</label>
              <input v-model.number="form.totalArea" type="number" class="input" min="0" />
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex justify-end gap-3">
        <button type="button" @click="router.back()" class="btn-secondary">Cancelar</button>
        <button type="submit" class="btn-primary" :disabled="saving">
          {{ saving ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear Propiedad') }}
        </button>
      </div>
    </form>
  </div>
</template>
