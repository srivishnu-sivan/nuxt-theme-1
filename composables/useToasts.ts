// composables/useToasts.ts
import { ref } from 'vue';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral';

export interface ToastMessage {
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number; // in ms, 0 or undefined for persistent
  title?: string;
  // Add other options like actions if needed
}

const toasts = ref<ToastMessage[]>([]);

export function useToasts() {
  const addToast = (options: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    toasts.value.unshift({ ...options, id }); // Add to the beginning of the array
  };

  const removeToast = (id: string) => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  };

  // Helper functions for common types
  const info = (message: string, options: Partial<Omit<ToastMessage, 'id' | 'variant' | 'message'>> = {}) => {
      addToast({ message, variant: 'info', ...options });
  }
  const success = (message: string, options: Partial<Omit<ToastMessage, 'id' | 'variant' | 'message'>> = {}) => {
      addToast({ message, variant: 'success', duration: options.duration ?? 4000, ...options }); // Default duration for success
  }
  const warning = (message: string, options: Partial<Omit<ToastMessage, 'id' | 'variant' | 'message'>> = {}) => {
      addToast({ message, variant: 'warning', ...options });
  }
  const error = (message: string, options: Partial<Omit<ToastMessage, 'id' | 'variant' | 'message'>> = {}) => {
      addToast({ message, variant: 'error', ...options });
  }

  return {
    toasts, // Readonly ref recommended if exposing globally, but mutable needed here
    addToast,
    removeToast,
    // Expose helper functions
    info,
    success,
    warning,
    error,
  };
}