<template>
  <div class="relative inline-block group">
    <!-- Element that triggers the tooltip -->
    <slot></slot>

    <!-- Tooltip Content -->
    <div
      role="tooltip"
      :class="[
        'absolute z-30 px-3 py-2 text-xs font-medium text-white transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm dark:bg-gray-700',
        'opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus:opacity-100 group-focus:visible', // Visibility on hover/focus
        tooltipPositionClass,
      ]"
    >
      <slot name="content">
        {{ text }}
      </slot>
       <!-- Arrow -->
      <div class="tooltip-arrow" :class="arrowPositionClass" data-popper-arrow></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

const props = withDefaults(defineProps<{
  text?: string; // Use this OR the #content slot
  position?: TooltipPosition;
}>(), {
  position: 'top',
});

// --- Positioning Classes ---
// Adjust margins (e.g., mb-2, mt-2) as needed for spacing

const tooltipPositionClass = computed(() => {
  switch (props.position) {
    case 'bottom':
      return 'top-full left-1/2 transform -translate-x-1/2 mt-2';
    case 'left':
      return 'top-1/2 right-full transform -translate-y-1/2 mr-2';
    case 'right':
      return 'top-1/2 left-full transform -translate-y-1/2 ml-2';
    case 'top':
    default:
      return 'bottom-full left-1/2 transform -translate-x-1/2 mb-2';
  }
});

const arrowPositionClass = computed(() => {
  switch (props.position) {
    case 'bottom':
      return '-top-1 left-1/2 transform -translate-x-1/2'; // Arrow points up
    case 'left':
      return 'top-1/2 -right-1 transform -translate-y-1/2'; // Arrow points right
    case 'right':
      return 'top-1/2 -left-1 transform -translate-y-1/2'; // Arrow points left
    case 'top':
    default:
       return '-bottom-1 left-1/2 transform -translate-x-1/2'; // Arrow points down
  }
});
</script>

<style scoped>
/* Base arrow style */
.tooltip-arrow,
.tooltip-arrow::before {
  @apply absolute w-2 h-2 bg-inherit; /* Use inherit to match tooltip background */
}

.tooltip-arrow {
  @apply invisible; /* Hide base arrow square */
}

/* Create the triangle */
.tooltip-arrow::before {
  @apply visible content-[''] transform rotate-45;
}

/* Adjust arrow pseudo-element based on position (tailwind doesn't directly support this well) */
/* These might need tweaking based on exact positioning classes */

/* Arrow pointing down (for position=top) */
[data-popper-arrow].-bottom-1::before {
   /* Already rotated 45, position handled by parent */
}

/* Arrow pointing up (for position=bottom) */
[data-popper-arrow].-top-1::before {
   /* Already rotated 45, position handled by parent */
}

/* Arrow pointing right (for position=left) */
[data-popper-arrow].-right-1::before {
   /* Already rotated 45, position handled by parent */
}

/* Arrow pointing left (for position=right) */
[data-popper-arrow].-left-1::before {
   /* Already rotated 45, position handled by parent */
}
</style>