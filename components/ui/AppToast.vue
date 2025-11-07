<template>
  <Transition
    appear
    enter-active-class="transition duration-300 ease-out"
    :enter-from-class="positionClasses.enterFrom"
    :enter-to-class="positionClasses.enterTo"
    leave-active-class="transition duration-200 ease-in"
    :leave-from-class="positionClasses.leaveFrom"
    :leave-to-class="positionClasses.leaveTo"
  >
    <div
      role="alert"
      aria-live="assertive"
      :class="['toast', `toast-${variant}`]"
    >
      <div class="flex items-start space-x-3">
        <!-- Icon -->
        <component
          v-if="iconComponent && showIcon"
          :is="iconComponent"
          class="h-6 w-6 flex-shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <!-- Content -->
        <div class="flex-1 text-sm">
          <p v-if="title" class="font-medium">{{ title }}</p>
          <p :class="{ 'mt-1': title }">{{ message }}</p>
        </div>
        <!-- Close Button -->
        <button
          type="button"
          class="p-1 -m-1 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
           :class="[`hover:bg-${variant}/20`, `focus:ring-${variant}`, `focus:ring-offset-current`]"
          @click="close"
           aria-label="Dismiss notification"
        >
          <XMarkIcon class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import {
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'; // Using outline for toasts often looks lighter
import type { ToastVariant } from '~/composables/useToasts'; // Import type
import { useToasts } from '~/composables/useToasts'; // Import composable

const props = withDefaults(defineProps<{
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number; // ms
  title?: string;
  position?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left'; // Passed from container
}>(), {
  variant: 'info',
  duration: 5000, // Default 5 seconds
  position: 'top-right',
});

const { removeToast } = useToasts();
let timeoutId: ReturnType<typeof setTimeout> | null = null;

const showIcon = true; // Could be a prop if needed

function close() {
    clearTimeoutIfExists();
    removeToast(props.id);
}

function clearTimeoutIfExists() {
     if (timeoutId) {
       clearTimeout(timeoutId);
       timeoutId = null;
   }
}

onMounted(() => {
    if (props.duration && props.duration > 0) {
        timeoutId = setTimeout(close, props.duration);
    }
});

onUnmounted(() => {
    clearTimeoutIfExists();
});


const iconComponent = computed(() => {
    // Use filled icons for toasts? Or outline? Preference choice. Using outline here.
    switch (props.variant) {
        case 'success': return CheckCircleIcon;
        case 'warning': return ExclamationTriangleIcon;
        case 'error': return XCircleIcon;
        case 'info':
        case 'neutral':
        default: return InformationCircleIcon;
    }
});

// Transition classes based on position
const positionClasses = computed(() => {
    const isRight = props.position.includes('right');
    const isLeft = props.position.includes('left');
    // const isTop = props.position.includes('top');
    // const isBottom = props.position.includes('bottom');

    if (isRight) {
        return {
            enterFrom: 'opacity-0 translate-x-full', enterTo: 'opacity-100 translate-x-0',
            leaveFrom: 'opacity-100 translate-x-0', leaveTo: 'opacity-0 translate-x-full'
        }
    }
    if (isLeft) {
        return {
            enterFrom: 'opacity-0 -translate-x-full', enterTo: 'opacity-100 translate-x-0',
            leaveFrom: 'opacity-100 translate-x-0', leaveTo: 'opacity-0 -translate-x-full'
        }
    }
    // Default (e.g., center top/bottom - add if needed)
    return {
         enterFrom: 'opacity-0 translate-y-4', enterTo: 'opacity-100 translate-y-0',
         leaveFrom: 'opacity-100 translate-y-0', leaveTo: 'opacity-0 translate-y-4'
    }
});


</script>

<style scoped>
.toast {
  @apply w-full max-w-sm p-4 rounded-lg shadow-lg border pointer-events-auto;
  /* Reuse alert styles */
  /* Add specific bg/text colors if different from alert */
}
.toast-info { @apply bg-info/10 border-info/30 text-info; }
.toast-success { @apply bg-success/10 border-success/30 text-success; }
.toast-warning { @apply bg-warning/10 border-warning/30 text-warning; }
.toast-error { @apply bg-error/10 border-error/30 text-error; }
.toast-neutral { @apply bg-base-200 border-base-300 text-base-content; }

/* Adjust close button focus ring offset color based on background */
.toast-info button:focus-visible { @apply ring-offset-info/10; }
.toast-success button:focus-visible { @apply ring-offset-success/10; }
.toast-warning button:focus-visible { @apply ring-offset-warning/10; }
.toast-error button:focus-visible { @apply ring-offset-error/10; }
.toast-neutral button:focus-visible { @apply ring-offset-base-200; }
</style>