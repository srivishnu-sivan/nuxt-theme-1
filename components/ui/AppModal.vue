<template>
  <TransitionRoot appear :show="isOpen" as="template">
    <Dialog as="div" @close="closeModal" class="relative z-50">
      <!-- Backdrop -->
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/50 dark:bg-black/70" />
      </TransitionChild>

      <!-- Modal Container -->
      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4 text-center">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel
              class="w-full transform overflow-hidden rounded-lg bg-base-100 p-6 text-left align-middle shadow-xl transition-all"
              :class="sizeClass"
            >
              <!-- Header -->
              <div v-if="$slots.header || title" class="flex items-start justify-between pb-4 border-b border-base-300/50">
                 <slot name="header">
                    <DialogTitle as="h3" class="text-lg font-medium leading-6 text-base-content">
                       {{ title }}
                    </DialogTitle>
                 </slot>
                 <button
                    v-if="!persistent"
                    @click="closeModal"
                    type="button"
                    class="p-1 -m-1 rounded-md text-base-content/50 hover:text-base-content focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100"
                    aria-label="Close modal"
                 >
                    <XMarkIcon class="h-5 w-5" aria-hidden="true" />
                 </button>
              </div>

              <!-- Body -->
              <div class="mt-4 text-sm text-base-content/90">
                <slot>
                    <!-- Default slot for modal content -->
                    <p v-if="!$slots.default">Modal content goes here.</p>
                </slot>
              </div>

              <!-- Footer -->
              <div v-if="$slots.footer" class="mt-6 pt-4 border-t border-base-300/50 flex justify-end space-x-3">
                <slot name="footer"></slot>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/vue';
import { XMarkIcon } from '@heroicons/vue/24/outline';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full';

const props = withDefaults(defineProps<{
  modelValue: boolean; // Use v-model:modelValue
  title?: string;
  size?: ModalSize;
  persistent?: boolean; // If true, clicking backdrop doesn't close
}>(), {
  size: 'md',
  persistent: false,
});

const emit = defineEmits(['update:modelValue', 'close', 'open']);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

watch(isOpen, (newValue) => {
    if(newValue) {
        emit('open');
    } else {
        emit('close');
    }
});

function closeModal() {
  if (!props.persistent) {
    isOpen.value = false;
  }
}

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm': return 'max-w-sm';
    case 'md': return 'max-w-md'; // Default
    case 'lg': return 'max-w-lg';
    case 'xl': return 'max-w-xl';
    case '2xl': return 'max-w-2xl';
    case '3xl': return 'max-w-3xl';
    case '4xl': return 'max-w-4xl';
    case '5xl': return 'max-w-5xl h-[60vh]'; // Adjust height as needed
    case 'full': return 'max-w-full h-full'; // Needs careful styling
    default: return 'max-w-md';
  }
});
</script>