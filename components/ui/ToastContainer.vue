<template>
  <div
    aria-live="polite"
    aria-atomic="true"
    class="fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 z-[100]"
    :class="positionClasses"
  >
    <div class="flex w-full flex-col items-center space-y-4 sm:items-end">
      <!-- Need TransitionGroup for list animations -->
      <TransitionGroup name="toast-list" tag="div" class="w-full">
         <AppToast
            v-for="toast in toasts"
            :key="toast.id"
            :id="toast.id"
            :message="toast.message"
            :variant="toast.variant"
            :duration="toast.duration"
            :title="toast.title"
            :position="position"
         />
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useToasts } from '~/composables/useToasts';
import AppToast from './AppToast.vue';

type ToastPosition = 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left'; // Add more if needed

const props = withDefaults(defineProps<{
    position?: ToastPosition;
}>(), {
    position: 'top-right',
});

const { toasts } = useToasts();

const positionClasses = computed(() => {
    switch(props.position) {
        case 'top-left': return 'sm:items-start';
        case 'bottom-left': return 'sm:items-start justify-end';
        case 'bottom-right': return 'sm:items-end justify-end';
        case 'top-right':
        default: return 'sm:items-end';
    }
});

</script>

<style>
/* Transitions for TransitionGroup */
.toast-list-move, /* apply transition to moving elements */
.toast-list-enter-active,
.toast-list-leave-active {
  transition: all 0.5s ease;
}

.toast-list-enter-from,
.toast-list-leave-to {
  opacity: 0;
  transform: translateX(30px); /* Adjust based on position */
}

/* ensure leaving items are taken out of layout flow so that moving
   animations can be calculated correctly. */
.toast-list-leave-active {
  position: absolute;
  width: 100%; /* Prevent shrinking */
}
</style>