import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';

// Layouts
const MainLayout = () => import('@/layouts/MainLayout.vue');
const AuthLayout = () => import('@/layouts/AuthLayout.vue');

// Auth Pages
const LoginPage = () => import('@/pages/auth/LoginPage.vue');
const ForgotPasswordPage = () => import('@/pages/auth/ForgotPasswordPage.vue');

// Dashboard
const DashboardPage = () => import('@/pages/dashboard/DashboardPage.vue');

// Properties
const PropertiesListPage = () => import('@/pages/properties/PropertiesListPage.vue');
const PropertyDetailPage = () => import('@/pages/properties/PropertyDetailPage.vue');
const PropertyFormPage = () => import('@/pages/properties/PropertyFormPage.vue');

// Owners
const OwnersListPage = () => import('@/pages/owners/OwnersListPage.vue');
const OwnerDetailPage = () => import('@/pages/owners/OwnerDetailPage.vue');
const OwnerFormPage = () => import('@/pages/owners/OwnerFormPage.vue');

// Clients
const ClientsListPage = () => import('@/pages/clients/ClientsListPage.vue');
const ClientDetailPage = () => import('@/pages/clients/ClientDetailPage.vue');
const ClientFormPage = () => import('@/pages/clients/ClientFormPage.vue');

// Users
const UsersListPage = () => import('@/pages/users/UsersListPage.vue');
const UserFormPage = () => import('@/pages/users/UserFormPage.vue');

// Transactions
const TransactionsListPage = () => import('@/pages/transactions/TransactionsListPage.vue');
const TransactionDetailPage = () => import('@/pages/transactions/TransactionDetailPage.vue');

// Settings
const SettingsPage = () => import('@/pages/settings/SettingsPage.vue');

const routes: RouteRecordRaw[] = [
  // Auth routes
  {
    path: '/auth',
    component: AuthLayout,
    meta: { guest: true },
    children: [
      {
        path: '',
        redirect: '/auth/login',
      },
      {
        path: 'login',
        name: 'login',
        component: LoginPage,
        meta: { title: 'Iniciar Sesión' },
      },
      {
        path: 'forgot-password',
        name: 'forgot-password',
        component: ForgotPasswordPage,
        meta: { title: 'Recuperar Contraseña' },
      },
    ],
  },

  // Main app routes
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/dashboard',
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: DashboardPage,
        meta: { title: 'Dashboard' },
      },

      // Properties
      {
        path: 'properties',
        name: 'properties',
        component: PropertiesListPage,
        meta: { title: 'Propiedades', permission: 'read:Property' },
      },
      {
        path: 'properties/new',
        name: 'property-create',
        component: PropertyFormPage,
        meta: { title: 'Nueva Propiedad', permission: 'create:Property' },
      },
      {
        path: 'properties/:id',
        name: 'property-detail',
        component: PropertyDetailPage,
        meta: { title: 'Detalle de Propiedad', permission: 'read:Property' },
      },
      {
        path: 'properties/:id/edit',
        name: 'property-edit',
        component: PropertyFormPage,
        meta: { title: 'Editar Propiedad', permission: 'update:Property' },
      },

      // Owners
      {
        path: 'owners',
        name: 'owners',
        component: OwnersListPage,
        meta: { title: 'Propietarios', permission: 'read:Owner' },
      },
      {
        path: 'owners/new',
        name: 'owner-create',
        component: OwnerFormPage,
        meta: { title: 'Nuevo Propietario', permission: 'create:Owner' },
      },
      {
        path: 'owners/:id',
        name: 'owner-detail',
        component: OwnerDetailPage,
        meta: { title: 'Detalle de Propietario', permission: 'read:Owner' },
      },
      {
        path: 'owners/:id/edit',
        name: 'owner-edit',
        component: OwnerFormPage,
        meta: { title: 'Editar Propietario', permission: 'update:Owner' },
      },

      // Clients
      {
        path: 'clients',
        name: 'clients',
        component: ClientsListPage,
        meta: { title: 'Clientes', permission: 'read:Client' },
      },
      {
        path: 'clients/new',
        name: 'client-create',
        component: ClientFormPage,
        meta: { title: 'Nuevo Cliente', permission: 'create:Client' },
      },
      {
        path: 'clients/:id',
        name: 'client-detail',
        component: ClientDetailPage,
        meta: { title: 'Detalle de Cliente', permission: 'read:Client' },
      },
      {
        path: 'clients/:id/edit',
        name: 'client-edit',
        component: ClientFormPage,
        meta: { title: 'Editar Cliente', permission: 'update:Client' },
      },

      // Transactions
      {
        path: 'transactions',
        name: 'transactions',
        component: TransactionsListPage,
        meta: { title: 'Transacciones', permission: 'read:Transaction' },
      },
      {
        path: 'transactions/:id',
        name: 'transaction-detail',
        component: TransactionDetailPage,
        meta: { title: 'Detalle de Transacción', permission: 'read:Transaction' },
      },

      // Users
      {
        path: 'users',
        name: 'users',
        component: UsersListPage,
        meta: { title: 'Usuarios', permission: 'read:User' },
      },
      {
        path: 'users/new',
        name: 'user-create',
        component: UserFormPage,
        meta: { title: 'Nuevo Usuario', permission: 'create:User' },
      },
      {
        path: 'users/:id/edit',
        name: 'user-edit',
        component: UserFormPage,
        meta: { title: 'Editar Usuario', permission: 'update:User' },
      },

      // Settings
      {
        path: 'settings',
        name: 'settings',
        component: SettingsPage,
        meta: { title: 'Configuración' },
      },
    ],
  },

  // Redirect /login to /auth/login
  {
    path: '/login',
    redirect: '/auth/login',
  },

  // 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});

// Navigation guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();

  // Set page title
  document.title = to.meta.title ? `${to.meta.title} | Inmobiliaria` : 'Inmobiliaria';

  // Check if route requires auth
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      // Try to fetch user if token exists
      if (authStore.accessToken) {
        try {
          await authStore.fetchUser();
        } catch (error) {
          return next({ name: 'login', query: { redirect: to.fullPath } });
        }
      } else {
        return next({ name: 'login', query: { redirect: to.fullPath } });
      }
    }

    // Check permission if specified
    if (to.meta.permission && !authStore.can(to.meta.permission as string)) {
      return next({ name: 'dashboard' });
    }
  }

  // Redirect authenticated users away from guest routes
  if (to.meta.guest && authStore.isAuthenticated) {
    return next({ name: 'dashboard' });
  }

  next();
});

export default router;
