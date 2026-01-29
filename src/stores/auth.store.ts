import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, LoginCredentials } from '@/types';
import { authService } from '@/services/auth.service';
import router from '@/router';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null);
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'));
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'));
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Getters
  const isAuthenticated = computed(() => !!accessToken.value && !!user.value);
  const fullName = computed(() => user.value ? `${user.value.firstName} ${user.value.lastName}` : '');
  const userRole = computed(() => user.value?.role?.name || '');
  const userPermissions = computed(() => user.value?.role?.permissions || []);

  // Actions
  const login = async (credentials: LoginCredentials) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await authService.login(credentials);

      // Store tokens
      accessToken.value = response.accessToken;
      refreshToken.value = response.refreshToken;
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);

      // Store user
      user.value = response.user;

      // Redirect to dashboard
      router.push('/dashboard');
    } catch (err: any) {
      error.value = err.message || 'Error al iniciar sesión';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (err) {
      // Ignore logout errors
    } finally {
      // Clear state
      user.value = null;
      accessToken.value = null;
      refreshToken.value = null;
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');

      // Redirect to login
      router.push('/login');
    }
  };

  const fetchUser = async () => {
    if (!accessToken.value) return;

    loading.value = true;
    try {
      user.value = await authService.getMe();
    } catch (err: any) {
      // If token is invalid, logout
      if (err.status === 401) {
        await logout();
      }
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const hasPermission = (action: string, subject: string): boolean => {
    if (!user.value) return false;

    // Admin has all permissions
    if (userRole.value === 'admin') return true;

    // Check specific permission
    return userPermissions.value.some(
      (p) => (p.action === action || p.action === 'manage') &&
             (p.subject === subject || p.subject === 'all')
    );
  };

  const can = (permission: string): boolean => {
    const parts = permission.split(':');
    const action = parts[0] || '';
    const subject = parts[1] || 'all';
    return hasPermission(action, subject);
  };

  // Initialize - fetch user if token exists
  const initialize = async () => {
    if (accessToken.value) {
      try {
        await fetchUser();
      } catch (err) {
        // Token might be invalid
      }
    }
  };

  return {
    // State
    user,
    accessToken,
    loading,
    error,
    // Getters
    isAuthenticated,
    fullName,
    userRole,
    userPermissions,
    // Actions
    login,
    logout,
    fetchUser,
    hasPermission,
    can,
    initialize,
  };
});
