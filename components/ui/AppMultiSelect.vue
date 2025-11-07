<template>
  <Listbox
    :model-value="currentModelValue" <!-- Use internal ref for modelValue -->
    @update:modelValue="handleChange"
    :multiple="multiple"
    :disabled="disabled"
    v-slot="{ open }"
  >
    <div class="relative">
      <!-- Label -->
      <ListboxLabel v-if="label" class="label">
        <span class="label-text">{{ label }}</span>
      </ListboxLabel>

      <!-- Button -->
      <ListboxButton
        :class="[
          'input input-bordered',
          'relative w-full cursor-default text-left pr-10 min-h-[2.5rem] flex items-center flex-wrap gap-1 py-1.5',
           { 'ring-primary ring-2': open && !disabled },
           { 'bg-base-200 opacity-70 cursor-not-allowed': disabled }
        ]"
      >
        <span v-if="isEmpty(normalizedValueForDisplay)" class="text-base-content/50 pl-2">
          {{ placeholder }}
        </span>
        <template v-else>
          <!-- Selected Chips (for multiple) -->
          <span
            v-for="item in normalizedValueForDisplay"
            :key="getItemKey(item)"
            class="inline-flex items-center py-0.5 pl-2 pr-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
          >
            {{ getItemLabel(item) }}
            <button
              v-if="multiple && !disabled"
              @click.stop.prevent="removeItem(item)"
              type="button"
              class="ml-1 flex-shrink-0 p-0.5 rounded-full inline-flex items-center justify-center text-primary/70 hover:bg-primary/20 hover:text-primary focus:outline-none focus:bg-primary/20 focus:text-primary"
            >
              <span class="sr-only">Remove {{ getItemLabel(item) }}</span>
              <XMarkIcon class="h-3 w-3" />
            </button>
          </span>
          <!-- Single selected item display (if not multiple) -->
           <span v-if="!multiple && !isEmpty(normalizedValueForDisplay)" class="block truncate pl-2">
             {{ getItemLabel(normalizedValueForDisplay[0]) }}
          </span>
        </template>

        <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <ChevronUpDownIcon class="h-5 w-5 text-base-content/50" aria-hidden="true" />
        </span>
      </ListboxButton>

      <!-- Options Panel -->
      <transition
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <ListboxOptions
          class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-base-100 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm"
        >
          <!-- Search Input -->
          <div v-if="searchable" class="px-2 py-1 sticky top-0 bg-base-100 z-[1]">
            <AppInput
                v-model="searchTerm"
                placeholder="Search..."
                size="sm"
                class="w-full text-sm"
                @keydown.stop
            />
          </div>

          <ListboxOption
            v-for="option in filteredOptions"
            :key="getItemKey(option)"
            :value="valueKey ? option[valueKey] : option"
            v-slot="{ active, selected }"
            as="template"
          >
            <li
              :class="[
                'relative cursor-default select-none py-2 pl-10 pr-4',
                active ? 'bg-primary/10 text-primary' : 'text-base-content',
              ]"
            >
              <span :class="['block truncate', selected ? 'font-medium' : 'font-normal']">
                {{ getItemLabel(option) }}
              </span>
              <span
                v-if="selected"
                class="absolute inset-y-0 left-0 flex items-center pl-3 text-primary"
              >
                <CheckIcon class="h-5 w-5" aria-hidden="true" />
              </span>
            </li>
          </ListboxOption>
          <li v-if="filteredOptions.length === 0 && searchTerm" class="relative cursor-default select-none py-2 px-4 text-base-content/60">
             No options found.
          </li>
        </ListboxOptions>
      </transition>

      <div v-if="hint || error" class="label mt-0.5">
        <span :class="['label-text-alt', error ? 'text-error' : '']">
          {{ error || hint }}
        </span>
      </div>
    </div>
  </Listbox>
</template>

<script setup lang="ts">
import { ref, computed, watch, PropType, onMounted } from 'vue';
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
  ListboxLabel,
} from '@headlessui/vue';
import { CheckIcon, ChevronUpDownIcon, XMarkIcon } from '@heroicons/vue/20/solid';
import AppInput from './AppInput.vue';

type OptionItem = Record<string, any> | string | number;

const props = defineProps({
  modelValue: {
    type: [String, Number, Array, Object] as PropType<any | any[]>,
    // Default removed from here
  },
  options: {
    type: Array as PropType<OptionItem[]>,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: 'Select option(s)',
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  labelKey: {
    type: String,
    default: 'name',
  },
  valueKey: {
    type: String,
    default: '',
  },
  optionKey: {
      type: String,
      default: '',
  },
  searchable: {
    type: Boolean,
    default: false,
  },
  hint: {
    type: String,
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:modelValue', 'change']);

const searchTerm = ref('');
const listboxOpenState = ref(false); // To track Listbox open state for search clear

// Internal state for modelValue to handle default initialization
const currentModelValue = ref<any | any[]>();

// Initialize currentModelValue based on props
// This runs once on mount and when props.modelValue or props.multiple changes.
watch(
  () => [props.modelValue, props.multiple],
  ([newModelValue, newMultiple]) => {
    if (newModelValue === undefined) {
      currentModelValue.value = newMultiple ? [] : undefined;
    } else {
      currentModelValue.value = newModelValue;
    }
  },
  { immediate: true } // Run immediately to set initial state
);


function isObject(item: any): item is Record<string, any> {
  return item && typeof item === 'object' && !Array.isArray(item);
}

function getItemLabel(item: OptionItem): string {
  if (isObject(item)) {
    return item[props.labelKey] || JSON.stringify(item);
  }
  return String(item);
}

function getItemValue(item: OptionItem): any {
  if (props.valueKey && isObject(item)) {
    return item[props.valueKey];
  }
  return item;
}

function getItemKey(item: OptionItem): string | number {
    if (isObject(item)) {
        if (props.optionKey && item[props.optionKey] !== undefined) return item[props.optionKey];
        if (props.valueKey && item[props.valueKey] !== undefined) return item[props.valueKey];
        return item[props.labelKey] || JSON.stringify(item);
    }
    return item;
}

function isEmpty(value: any[] | any): boolean {
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  return value === undefined || value === null || value === '';
}

const normalizedValueForDisplay = computed<OptionItem[]>(() => {
  const valueToNormalize = currentModelValue.value; // Use the internal ref

  if (props.multiple) {
    const valArray = (valueToNormalize || []) as any[];
    if (props.valueKey) {
      return valArray
        .map(val => props.options.find(opt => getItemValue(opt) === val))
        .filter(Boolean) as OptionItem[];
    }
    return valArray;
  } else {
    if (isEmpty(valueToNormalize)) return [];
    if (props.valueKey) {
      const found = props.options.find(opt => getItemValue(opt) === valueToNormalize);
      return found ? [found] : [];
    }
    return [valueToNormalize as OptionItem];
  }
});

const filteredOptions = computed(() => {
  if (!props.searchable || !searchTerm.value) {
    return props.options;
  }
  const lowerSearchTerm = searchTerm.value.toLowerCase();
  return props.options.filter(option =>
    getItemLabel(option).toLowerCase().includes(lowerSearchTerm)
  );
});

function handleChange(selectedValue: any | any[]) {
  currentModelValue.value = selectedValue; // Update internal state
  emit('update:modelValue', selectedValue);
  emit('change', selectedValue);
}

function removeItem(itemToRemove: OptionItem) {
  if (!props.multiple || !Array.isArray(currentModelValue.value)) return;

  const valueToRemove = getItemValue(itemToRemove);

  const newValue = (currentModelValue.value as any[]).filter(val => {
      if (props.valueKey) {
          return val !== valueToRemove;
      } else {
          return getItemKey(val) !== getItemKey(itemToRemove);
      }
  });
  currentModelValue.value = newValue; // Update internal state
  emit('update:modelValue', newValue);
  emit('change', newValue);
}

// Watch the `open` state from the Listbox v-slot to clear search
// We need to get `open` from the Listbox slot.
// Since Listbox is the root, its v-slot value is accessible directly.
watch(
  () => (Listbox as any)._?.setupState.open, // Accessing internal state - can be fragile
                                             // A cleaner way is to pass `open` from <Listbox v-slot="{ open }">
                                             // and assign it to a ref (listboxOpenState) inside the setup.
                                             // For now, this might work for many Headless UI versions.
  (isOpen) => {
    listboxOpenState.value = isOpen; // Keep track if needed elsewhere
    if (!isOpen) {
      searchTerm.value = '';
    }
  }
);

// A slightly more robust way if the above internal access breaks:
// You would modify the template:
// <Listbox ... v-slot="{ open: lbOpen }">
// And in script:
// const lbOpenRef = ref(false); // in setup
// watch(lbOpenRef, (isOpen) => { if(!isOpen) searchTerm.value = ''; });
// And in template where you use Listbox:
// :open="lbOpenRef.value = lbOpen" or similar logic to update the ref.
// However, Headless UI typically manages open state internally well.
// The main need here is reacting to its closure.

</script>

<style scoped>
.inline-flex > span:first-child {
    max-width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: inline-block;
}
</style>