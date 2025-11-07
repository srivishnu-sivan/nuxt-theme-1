<template>
  <AppModal
    :model-value="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    :size="size"
    persistent  
    @close="handleCancel" 
  >
    <template #header>
      <div class="flex items-center space-x-3">
        <component
            v-if="iconComponent && showIcon"
            :is="iconComponent"
            :class="['h-6 w-6 flex-shrink-0', iconColorClass]"
            aria-hidden="true"
        />
         <DialogTitle as="h3" class="text-lg font-medium leading-6 text-base-content">
           {{ title }}
         </DialogTitle>
      </div>
    </template>

    <p class="text-sm text-base-content/80">{{ message }}</p>

    <template #footer>
      <AppButton :variant="cancelVariant" @click="handleCancel" :size="buttonSize">
        {{ cancelText }}
      </AppButton>
      <AppButton :variant="confirmVariant" @click="handleConfirm" :size="buttonSize" ref="confirmButtonRef">
        {{ confirmText }}
      </AppButton>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, watch } from 'vue';
import { DialogTitle } from '@headlessui/vue';
import AppModal from './AppModal.vue'; // Re-use the modal
import AppButton from './AppButton.vue';
import {
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
} from '@heroicons/vue/24/outline';

type DialogVariant = 'info' | 'success' | 'warning' | 'error' | 'default';
type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral';
type ButtonSize = 'sm' | 'md' | 'lg';
type ModalSize = 'sm' | 'md' | 'lg';

const props = withDefaults(defineProps<{
  modelValue: boolean;
  title?: string;
  message: string;
  variant?: DialogVariant;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: ButtonVariant;
  cancelVariant?: ButtonVariant | 'ghost'; // Allow ghost for cancel
  showIcon?: boolean;
  size?: ModalSize;
  buttonSize?: ButtonSize;
}>(), {
  title: 'Confirmation',
  variant: 'default',
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  confirmVariant: 'primary',
  cancelVariant: 'ghost',
  showIcon: true,
  size: 'sm', // Dialogs are often smaller
  buttonSize: 'sm',
});

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel']);

const confirmButtonRef = ref<InstanceType<typeof AppButton> | null>(null);

watch(() => props.modelValue, async (newValue) => {
    // Focus the confirm button when the dialog opens for accessibility
    if (newValue) {
        await nextTick(); // Wait for modal to render
        // Headless UI Dialog usually handles initial focus, but we can refine it
        // Find the button within the component instance if necessary
        const buttonElement = confirmButtonRef.value?.$el as HTMLButtonElement | undefined;
        buttonElement?.focus();
    }
});


function handleConfirm() {
  emit('confirm');
  emit('update:modelValue', false); // Close after confirm
}

function handleCancel() {
  emit('cancel');
  emit('update:modelValue', false); // Close after cancel
}

const iconMap = {
  info: InformationCircleIcon,
  success: CheckCircleIcon,
  warning: ExclamationTriangleIcon,
  error: XCircleIcon,
  default: InformationCircleIcon, // Or null if no default icon
};

const colorMap = {
    info: 'text-info',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
    default: 'text-primary' // Or text-base-content
}

const iconComponent = computed(() => iconMap[props.variant]);
const iconColorClass = computed(() => colorMap[props.variant]);

</script>