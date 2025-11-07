<template>
  <Listbox
    :model-value="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    multiple
    as="div"
    class="relative"
    :disabled="disabled"
  >
    <ListboxLabel v-if="label" class="label">
      <span class="label-text">{{ label }}</span>
    </ListboxLabel>

    <div class="relative mt-1">
      <ListboxButton
        class="input input-bordered w-full flex items-center justify-between text-left min-h-[2.5rem] py-2"
        :class="{ 'input-disabled': disabled }"
      >
        <span class="block truncate" :class="{ 'text-base-content/50': selectedOptions.length === 0 }">
          {{ displayValue }}
        </span>
        <span class="pointer-events-none inset-y-0 right-0 flex items-center pr-1">
          <ChevronUpDownIcon class="h-5 w-5 text-base-content/50" aria-hidden="true" />
        </span>
      </ListboxButton>

      <transition
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <ListboxOptions
          class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-base-100 py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm z-10"
        >
          <ListboxOption
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            v-slot="{ active, selected }"
            as="template"
            :disabled="option.disabled"
          >
            <li
              :class="[
                active ? 'bg-primary/10 text-primary' : 'text-base-content',
                'relative cursor-default select-none py-2 pl-10 pr-4',
                 option.disabled ? 'opacity-50 cursor-not-allowed' : ''
              ]"
            >
              <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">
                {{ option.label }}
              </span>
              <span
                v-if="selected"
                class="absolute inset-y-0 left-0 flex items-center pl-3 text-primary"
              >
                <CheckIcon class="h-5 w-5" aria-hidden="true" />
              </span>
            </li>
          </ListboxOption>
           <div v-if="!options || options.length === 0" class="relative cursor-default select-none py-2 px-4 text-base-content/50">
              No options available.
            </div>
        </ListboxOptions>
      </transition>
    </div>
     <label v-if="hint" class="label">
       <span class="label-text-alt">{{ hint }}</span>
     </label>
  </Listbox>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  Listbox,
  ListboxButton,
  ListboxLabel,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/vue';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/vue/20/solid';

interface MultiselectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<{
  modelValue: (string | number)[]; // Array of selected values
  options: MultiselectOption[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  hint?: string;
}>(), {
  placeholder: 'Select options',
  disabled: false,
});

defineEmits(['update:modelValue']);

const selectedOptions = computed(() =>
  props.options.filter(opt => props.modelValue.includes(opt.value))
);

const displayValue = computed(() => {
  if (selectedOptions.value.length === 0) {
    return props.placeholder;
  }
  if (selectedOptions.value.length > 2) {
      return `${selectedOptions.value.length} options selected`;
  }
  return selectedOptions.value.map(opt => opt.label).join(', ');
});
</script>

<!-- Focus ring etc handled by input base styles -->
<!-- Option styles handled via ui-active/ui-selected from @headlessui/tailwindcss -->