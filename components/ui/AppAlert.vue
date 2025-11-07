<template>
  <div
    v-if="show"
    role="alert"
    :class="['alert', `alert-${variant}`]"
  >
    <div class="flex items-start space-x-3">
        <!-- Optional Icon -->
        <component v-if="iconComponent" :is="iconComponent" class="h-5 w-5 flex-shrink-0" aria-hidden="true" />
        <!-- Message -->
        <div class="flex-1 text-sm">
            <slot>
                {{ message }}
            </slot>
        </div>
        <!-- Optional Close Button -->
        <button
            v-if="dismissible"
            type="button"
            class="p-1 -m-1 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-current"
            :class="[`hover:bg-${variant}/20`, `focus:ring-${variant}`]"
            @click="dismiss"
        >
            <span class="sr-only">Dismiss</span>
            <XMarkIcon class="h-4 w-4" aria-hidden="true" />
        </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, type VNode, onUnmounted } from 'vue';
import {
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  XMarkIcon, // For dismiss button
} from '@heroicons/vue/20/solid'; // Using solid 20px icons

interface Props {
  modelValue?: boolean; // For v-model control
  message?: string;
  variant?: 'info' | 'success' | 'warning' | 'error' | 'neutral'; // Neutral can be base styling
  dismissible?: boolean;
  showIcon?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: true, // Default to visible if not using v-model
  variant: 'info',
  dismissible: false,
  showIcon: true,
});

const emit = defineEmits(['update:modelValue', 'dismiss']);

const internalShow = ref(props.modelValue);

// Sync internal state with v-model prop
watch(() => props.modelValue, (newValue) => {
  internalShow.value = newValue;
});

const show = computed(() => internalShow.value);

function dismiss() {
  internalShow.value = false;
  emit('update:modelValue', false); // For v-model
  emit('dismiss');
}

// Map variant to icon component
const iconComponent = computed((): VNode | null => {
    if (!props.showIcon) return null;
    switch (props.variant) {
        case 'success': return CheckCircleIcon;
        case 'warning': return ExclamationTriangleIcon;
        case 'error': return XCircleIcon;
        case 'info':
        default: return InformationCircleIcon;
    }
})
</script>

<style scoped>
.alert {
  @apply rounded-md p-4 border;
  /* Default text color is usually the content color of the variant */
}

/* Variant Styles (Background, Border, Text) */
.alert-info { @apply bg-info/10 border-info/30 text-info; }
.alert-success { @apply bg-success/10 border-success/30 text-success; }
.alert-warning { @apply bg-warning/10 border-warning/30 text-warning; }
.alert-error { @apply bg-error/10 border-error/30 text-error; }
.alert-neutral { @apply bg-base-200 border-base-300 text-base-content; } /* Base style */

/* Adjust close button focus ring offset color based on background */
.alert-info button { @apply focus:ring-offset-info/10; }
.alert-success button { @apply focus:ring-offset-success/10; }
.alert-warning button { @apply focus:ring-offset-warning/10; }
.alert-error button { @apply focus:ring-offset-error/10; }
.alert-neutral button { @apply focus:ring-offset-base-200; }
</style>