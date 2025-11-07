<template>
  <div class="form-control">
    <label v-if="label" :for="inputId" class="label">
      <span class="label-text">{{ label }}</span>
    </label>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :class="['input', `input-${variant}`, `input-${size}`, { 'input-bordered': bordered }]"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      v-bind="$attrs" 
    />
    <label v-if="hint || $slots.hint" class="label">
      <span class="label-text-alt"><slot name="hint">{{ hint }}</slot></span>
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  modelValue: string | number | null | undefined;
  label?: string;
  placeholder?: string;
  type?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral'; // For focus color
  size?: 'xs' | 'sm' | 'md' | 'lg';
  disabled?: boolean;
  required?: boolean;
  bordered?: boolean;
  id?: string;  
  hint?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  variant: 'neutral', // Default focus uses neutral, change if desired
  size: 'md',
  bordered: true, // Common style
  disabled: false,
  required: false,
});

defineEmits(['update:modelValue']);

// Generate a unique ID if none is provided
const inputId = computed(() => props.id || `input-${Math.random().toString(36).substring(2, 9)}`);
</script>

<style scoped>
/* Using @tailwindcss/forms plugin helps a lot here, but we add theme styles */
.form-control {
  @apply mb-4; /* Spacing */
}

.label {
  @apply block mb-1; /* Adjust spacing */
}

.label-text {
  @apply text-sm font-medium text-base-content;
  color: rgb(var(--color-base-content) / 0.8); /* Slightly lighter */
}
.label-text-alt {
  @apply text-xs text-base-content;
   color: rgb(var(--color-base-content) / 0.6); /* Even lighter */
}


.input {
  @apply block w-full rounded-md shadow-sm sm:text-sm
         disabled:cursor-not-allowed disabled:bg-base-200 disabled:opacity-70;
  background-color: rgb(var(--color-base-100));
  color: rgb(var(--color-base-content));
}

.input-bordered {
  @apply border border-base-300 focus:border-transparent; /* Hide default border on focus */
  border-color: rgb(var(--color-base-300) / 0.6);
}

/* Focus ring colors based on variant */
.input:focus {
  @apply ring-2 ring-offset-1 ring-offset-base-100;
}
.input-primary:focus { @apply ring-primary; }
.input-secondary:focus { @apply ring-secondary; }
.input-accent:focus { @apply ring-accent; }
.input-info:focus { @apply ring-info; }
.input-success:focus { @apply ring-success; }
.input-warning:focus { @apply ring-warning; }
.input-error:focus { @apply ring-error; }
.input-neutral:focus { @apply ring-neutral-focus; } /* Default focus */


/* Sizes */
.input-xs { @apply px-2 py-1 text-xs; }
.input-sm { @apply px-3 py-1.5 text-sm; }
.input-md { @apply px-4 py-2 text-sm; } /* Default */
.input-lg { @apply px-5 py-3 text-base; }

/* Add placeholder styling if needed */
.input::placeholder {
  @apply text-base-content opacity-40;
  color: rgb(var(--color-base-content) / 0.4);
}
</style>