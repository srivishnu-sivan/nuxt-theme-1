<template>
  <TransitionRoot appear :show="show" as="template">
    <TransitionChild
      as="template"
      :enter="`transition duration-${durationIn} ease-out`"
      :enter-from="enterFromClass"
      :enter-to="enterToClass"
      :leave="`transition duration-${durationOut} ease-in`"
      :leave-from="leaveFromClass"
      :leave-to="leaveToClass"
    >
      <slot></slot>
    </TransitionChild>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TransitionRoot, TransitionChild } from '@headlessui/vue';

type AnimationType = 'fade' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'pop' | 'none';

const props = withDefaults(defineProps<{
  show?: boolean;
  animation?: AnimationType;
  durationIn?: number; // Duration in ms for enter transition
  durationOut?: number; // Duration in ms for leave transition
}>(), {
  show: false,
  animation: 'fade',
  durationIn: 300,
  durationOut: 200,
});

const baseOpacity = 'opacity-0';
const targetOpacity = 'opacity-100';
const baseScale = 'scale-95';
const targetScale = 'scale-100';

const transitionClasses = computed(() => {
  switch (props.animation) {
    case 'slide-up':
      return {
        enterFrom: `${baseOpacity} translate-y-4 sm:translate-y-0 sm:scale-95`,
        enterTo: `${targetOpacity} translate-y-0 sm:scale-100`,
        leaveFrom: `${targetOpacity} translate-y-0 sm:scale-100`,
        leaveTo: `${baseOpacity} translate-y-4 sm:translate-y-0 sm:scale-95`,
      };
    case 'slide-down':
      return {
        enterFrom: `${baseOpacity} -translate-y-4 sm:translate-y-0 sm:scale-95`,
        enterTo: `${targetOpacity} translate-y-0 sm:scale-100`,
        leaveFrom: `${targetOpacity} translate-y-0 sm:scale-100`,
        leaveTo: `${baseOpacity} -translate-y-4 sm:translate-y-0 sm:scale-95`,
      };
     case 'slide-left': // Enters from right
       return {
         enterFrom: `${baseOpacity} translate-x-full`,
         enterTo: `${targetOpacity} translate-x-0`,
         leaveFrom: `${targetOpacity} translate-x-0`,
         leaveTo: `${baseOpacity} translate-x-full`,
       };
     case 'slide-right': // Enters from left
       return {
         enterFrom: `${baseOpacity} -translate-x-full`,
         enterTo: `${targetOpacity} translate-x-0`,
         leaveFrom: `${targetOpacity} translate-x-0`,
         leaveTo: `${baseOpacity} -translate-x-full`,
       };
    case 'pop':
      return {
        enterFrom: `${baseOpacity} ${baseScale}`,
        enterTo: `${targetOpacity} ${targetScale}`,
        leaveFrom: `${targetOpacity} ${targetScale}`,
        leaveTo: `${baseOpacity} ${baseScale}`,
      };
    case 'none':
        return { enterFrom: '', enterTo: '', leaveFrom: '', leaveTo: '' };
    case 'fade':
    default:
      return {
        enterFrom: baseOpacity,
        enterTo: targetOpacity,
        leaveFrom: targetOpacity,
        leaveTo: baseOpacity,
      };
  }
});

const enterFromClass = computed(() => transitionClasses.value.enterFrom);
const enterToClass = computed(() => transitionClasses.value.enterTo);
const leaveFromClass = computed(() => transitionClasses.value.leaveFrom);
const leaveToClass = computed(() => transitionClasses.value.leaveTo);

</script>

<style scoped>
/* Add any base styles for the wrapper if needed, though usually not required */
</style>