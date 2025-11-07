<template>
  <RadioGroup
    :model-value="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    :disabled="disabled"
  >
    <RadioGroupLabel v-if="label" class="label">
        <span class="label-text">{{ label }}</span>
    </RadioGroupLabel>
    <div class="space-y-2 mt-1">
      <RadioGroupOption
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="disabled || option.disabled"
        v-slot="{ active, checked, disabled: optionIsDisabled }"
        as="template"
      >
        <label
          :class="[
             optionIsDisabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
            'relative flex items-center p-3 rounded-lg transition-colors duration-150',
             active ? 'ring-2 ring-offset-2 ring-offset-base-100 ring-primary' : '',
             checked ? 'bg-primary/10 border border-primary/30' : 'border border-base-300/60 hover:bg-base-200',
          ]"
        >
          <span class="flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center"
               :class="[
                  checked ? 'bg-primary border-primary' : 'border-base-content/40',
               ]"
          >
            <span v-if="checked" class="w-2 h-2 rounded-full bg-primary-content"></span>
          </span>
          <span class="ml-3 flex flex-col">
            <RadioGroupLabel
              as="span"
              :class="['block text-sm font-medium', checked ? 'text-primary' : 'text-base-content']"
            >
              {{ option.label }}
            </RadioGroupLabel>
            <RadioGroupDescription v-if="option.description" as="span" class="text-xs text-base-content/70">
              {{ option.description }}
            </RadioGroupDescription>
          </span>
        </label>
      </RadioGroupOption>
    </div>
     <label v-if="hint" class="label mt-1">
       <span class="label-text-alt">{{ hint }}</span>
     </label>
  </RadioGroup>
</template>

<script setup lang="ts">
import {
  RadioGroup,
  RadioGroupLabel,
  RadioGroupDescription,
  RadioGroupOption,
} from '@headlessui/vue';

interface RadioOption {
  value: string | number;
  label: string;
  description?: string;
  disabled?: boolean;
}

withDefaults(defineProps<{
  modelValue: string | number | null | undefined;
  options: RadioOption[];
  label?: string;
  disabled?: boolean; // Disable the whole group
  hint?: string;
}>(), {
    disabled: false,
});

defineEmits(['update:modelValue']);
</script>