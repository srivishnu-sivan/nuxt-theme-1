<template>
  <div class="form-control items-start"> <!-- Changed from block to items-start -->
    <label :for="inputId" class="flex cursor-pointer py-2" :class="{ 'opacity-60 cursor-not-allowed': disabled }">
       <!-- Hidden Native Checkbox (Peer) -->
      <input
        :id="inputId"
        type="checkbox"
        :checked="modelValue"
        @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
        :disabled="disabled"
        :required="required"
        class="peer sr-only"
        v-bind="$attrs"
      />
       <!-- Visual Representation -->
      <span
         class="flex-shrink-0 w-5 h-5 rounded border border-base-content/40 mr-3 transition-colors duration-150 flex items-center justify-center"
         :class="{
            'bg-primary border-primary': modelValue,
            'peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-base-100 peer-focus-visible:ring-primary': !disabled,
            'bg-base-200': disabled
         }"
      >
          <CheckIcon v-if="modelValue" class="w-3.5 h-3.5 text-primary-content"/>
      </span>
       <!-- Label Text -->
      <span v-if="label || $slots.default" class="text-sm text-base-content select-none">
          <slot>{{ label }}</slot>
      </span>
    </label>
     <label v-if="hint" class="label -mt-2 ml-8"> <!-- Adjust hint position -->
       <span class="label-text-alt">{{ hint }}</span>
     </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CheckIcon } from '@heroicons/vue/20/solid';

const props = withDefaults(defineProps<{
  modelValue: boolean;
  label?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
   hint?: string;
}>(), {
  disabled: false,
  required: false,
});

defineEmits(['update:modelValue']);

const inputId = computed(() => props.id || `checkbox-${Math.random().toString(36).substring(2, 9)}`);
</script>