<template>
  <TransitionRoot appear :show="isOpen" as="template">
    <Dialog as="div" @close="closeDrawer" class="relative z-40">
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

      <!-- Drawer Container -->
       <div class="fixed inset-0 overflow-hidden">
        <div class="absolute inset-0 overflow-hidden">
          <div :class="['fixed flex max-w-full', positionClass]">
             <TransitionChild
                as="template"
                :enter="`transform transition ease-in-out duration-300 sm:duration-500 ${enterLeaveClass.enter}`"
                :enter-from="enterLeaveClass.enterFrom"
                :enter-to="enterLeaveClass.enterTo"
                :leave="`transform transition ease-in-out duration-300 sm:duration-500 ${enterLeaveClass.leave}`"
                :leave-from="enterLeaveClass.leaveFrom"
                :leave-to="enterLeaveClass.leaveTo"
             >
               <DialogPanel :class="['pointer-events-auto w-screen', sizeClass]">
                  <div class="flex h-full flex-col overflow-y-scroll bg-base-100 shadow-xl">
                    <!-- Header (Optional) -->
                    <div v-if="$slots.header || title" class="px-4 sm:px-6 py-4 border-b border-base-300/50">
                      <div class="flex items-start justify-between">
                         <slot name="header">
                            <DialogTitle class="text-lg font-medium text-base-content"> {{ title }} </DialogTitle>
                         </slot>
                         <div class="ml-3 flex h-7 items-center">
                            <button
                               type="button"
                               class="rounded-md p-1 text-base-content/50 hover:text-base-content focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100"
                               @click="closeDrawer"
                               aria-label="Close drawer"
                            >
                               <XMarkIcon class="h-6 w-6" aria-hidden="true" />
                            </button>
                         </div>
                      </div>
                    </div>

                    <!-- Body -->
                    <div class="relative mt-6 flex-1 px-4 sm:px-6">
                       <slot>
                           <!-- Drawer content goes here -->
                           <p v-if="!$slots.default">Drawer Content</p>
                       </slot>
                    </div>

                    <!-- Footer (Optional) -->
                     <div v-if="$slots.footer" class="px-4 sm:px-6 py-4 border-t border-base-300/50 flex justify-end space-x-3">
                       <slot name="footer"></slot>
                     </div>

                  </div>
               </DialogPanel>
             </TransitionChild>
          </div>
        </div>
       </div>

    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue';
import { XMarkIcon } from '@heroicons/vue/24/outline';

type DrawerPosition = 'left' | 'right' | 'top' | 'bottom';
type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';


const props = withDefaults(defineProps<{
  modelValue: boolean; // v-model:modelValue
  title?: string;
  position?: DrawerPosition;
  size?: DrawerSize;
  persistent?: boolean;
}>(), {
    position: 'right',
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

function closeDrawer() {
    if (!props.persistent) {
        isOpen.value = false;
    }
}

const positionClass = computed(() => {
    switch(props.position) {
        case 'left': return 'inset-y-0 left-0';
        case 'top': return 'inset-x-0 top-0';
        case 'bottom': return 'inset-x-0 bottom-0';
        case 'right':
        default: return 'inset-y-0 right-0';
    }
});

const sizeClass = computed(() => {
    const isVertical = props.position === 'left' || props.position === 'right';
    switch(props.size) {
        case 'xs': return isVertical ? 'max-w-xs' : 'max-h-xs';
        case 'sm': return isVertical ? 'max-w-sm' : 'max-h-sm';
        case 'lg': return isVertical ? 'max-w-lg' : 'max-h-lg';
        case 'xl': return isVertical ? 'max-w-xl' : 'max-h-xl';
        case 'full': return isVertical ? 'max-w-full' : 'max-h-full'; // Usually full width/height
        case 'md':
        default: return isVertical ? 'max-w-md' : 'max-h-md';
    }
});

const enterLeaveClass = computed(() => {
    switch(props.position) {
        case 'left': return { enter: '', enterFrom: '-translate-x-full', enterTo: 'translate-x-0', leave: '', leaveFrom: 'translate-x-0', leaveTo: '-translate-x-full' };
        case 'top': return { enter: '', enterFrom: '-translate-y-full', enterTo: 'translate-y-0', leave: '', leaveFrom: 'translate-y-0', leaveTo: '-translate-y-full' };
        case 'bottom': return { enter: '', enterFrom: 'translate-y-full', enterTo: 'translate-y-0', leave: '', leaveFrom: 'translate-y-0', leaveTo: 'translate-y-full' };
        case 'right':
        default: return { enter: '', enterFrom: 'translate-x-full', enterTo: 'translate-x-0', leave: '', leaveFrom: 'translate-x-0', leaveTo: 'translate-x-full' };
    }
});


</script>