<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'btn',
      `btn-${variant}`,
      `btn-${size}`,
      { 'btn-disabled': disabled },
      { 'btn-loading': loading },
      { 'btn-block': block },
      { 'btn-outline': outline },
      { 'btn-ghost': ghost },
      { 'btn-link': link },
    ]"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="btn-loading-spinner"></span>
    <slot v-else />
  </button>
</template>

<script setup lang="ts">
interface Props {
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  outline?: boolean;
  ghost?: boolean;
  link?: boolean;
  block?: boolean;
}

withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  outline: false,
  ghost: false,
  link: false,
  block: false,
});

defineEmits(['click']);
</script>

<style scoped>
/* Base button styles */
.btn {
  @apply inline-flex items-center justify-center rounded-md border border-transparent
         px-4 py-2 text-sm font-medium shadow-sm transition-colors duration-150
         focus:outline-none focus:ring-2 focus:ring-offset-2
         disabled:opacity-50 disabled:cursor-not-allowed;
}

/* Sizes */
.btn-xs { @apply px-2.5 py-1.5 text-xs rounded; }
.btn-sm { @apply px-3 py-2 text-sm leading-4 rounded-md; }
.btn-md { @apply px-4 py-2 text-sm rounded-md; } /* Default */
.btn-lg { @apply px-6 py-3 text-base rounded-md; }

/* Variants (Background + Text Color) */
.btn-primary { @apply bg-primary text-primary-content hover:bg-primary-hover focus:ring-primary; }
.btn-secondary { @apply bg-secondary text-secondary-content hover:bg-secondary-hover focus:ring-secondary; }
.btn-accent { @apply bg-accent text-accent-content hover:bg-accent-hover focus:ring-accent; }
.btn-info { @apply bg-info text-info-content hover:bg-info/90 focus:ring-info; }
.btn-success { @apply bg-success text-success-content hover:bg-success/90 focus:ring-success; }
.btn-warning { @apply bg-warning text-warning-content hover:bg-warning/90 focus:ring-warning; }
.btn-error { @apply bg-error text-error-content hover:bg-error/90 focus:ring-error; }
.btn-neutral { @apply bg-neutral-focus text-neutral-content hover:bg-neutral-focus/90 focus:ring-neutral-focus; }


/* Outline Modifier */
.btn-outline {
  @apply border-current bg-transparent shadow-sm hover:text-opacity-80;
}
.btn-outline.btn-primary { @apply text-primary border-primary hover:bg-primary hover:text-primary-content; }
.btn-outline.btn-secondary { @apply text-secondary border-secondary hover:bg-secondary hover:text-secondary-content; }
.btn-outline.btn-accent { @apply text-accent border-accent hover:bg-accent hover:text-accent-content; }
/* Add outlines for info, success, warning, error, neutral if needed */
.btn-outline.btn-neutral { @apply text-neutral-content border-neutral-focus hover:bg-neutral-focus hover:text-neutral-content; }


/* Ghost Modifier */
.btn-ghost {
   @apply border border-transparent bg-transparent shadow-none
          hover:bg-opacity-20 focus:bg-opacity-20;
}
.btn-ghost.btn-primary { @apply text-primary hover:bg-primary; }
.btn-ghost.btn-secondary { @apply text-secondary hover:bg-secondary; }
.btn-ghost.btn-accent { @apply text-accent hover:bg-accent; }
/* Add ghosts for info, success, warning, error, neutral */
.btn-ghost.btn-neutral { @apply text-neutral-content hover:bg-neutral-focus; }
.btn-ghost:hover { @apply text-opacity-100; } /* Override potential text opacity from outline */


/* Link Modifier */
.btn-link {
  @apply border-transparent bg-transparent shadow-none underline decoration-current
         hover:text-opacity-80 focus:text-opacity-80 disabled:no-underline;
}
.btn-link.btn-primary { @apply text-primary; }
.btn-link.btn-secondary { @apply text-secondary; }
.btn-link.btn-accent { @apply text-accent; }
/* Add links for info, success, warning, error, neutral */
.btn-link.btn-neutral { @apply text-neutral-content; }


/* Block Modifier */
.btn-block { @apply w-full; }

/* Loading State */
.btn-loading { @apply relative !text-transparent select-none pointer-events-none; }
.btn-loading .btn-loading-spinner {
  @apply absolute inset-0 flex items-center justify-center;
}
.btn-loading .btn-loading-spinner::after {
  @apply block h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent content-[''];
}
.btn-outline.btn-loading .btn-loading-spinner::after { @apply border-current border-r-transparent; } /* Ensure spinner color matches */
.btn-primary.btn-outline.btn-loading .btn-loading-spinner::after { @apply border-primary border-r-transparent; }
/* Add specific spinner colors for other outline variants if needed */
</style>