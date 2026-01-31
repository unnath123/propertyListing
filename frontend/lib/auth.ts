import { adminApi } from './api';

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('auth_token');
}

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

export async function checkAuth(): Promise<boolean> {
  if (!isAuthenticated()) return false;
  
  try {
    await adminApi.getCurrentUser();
    return true;
  } catch {
    adminApi.logout();
    return false;
  }
}
