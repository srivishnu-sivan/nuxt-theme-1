<template>
  <Menu as="div" class="relative inline-block text-left">
    <div>
      <MenuButton
        class="btn btn-neutral btn-sm inline-flex w-full justify-center items-center"
        :class="buttonClass"
      >
        <slot name="button">
          <span>{{ buttonText }}</span>
          <ChevronDownIcon class="-mr-1 ml-2 h-5 w-5 text-current/70" aria-hidden="true" />
        </slot>
      </MenuButton>
    </div>

    <transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <MenuItems
        class="absolute mt-2 w-56 origin-top-right rounded-md bg-base-100 shadow-lg ring-1 ring-black/5 focus:outline-none z-10"
        :class="positionClass"
      >
        <div class="px-1 py-1">
          <!-- Use slot for flexible items -->
          <slot>
            <!-- Fallback or example items -->
            <MenuItem v-slot="{ active }">
              <button
                :class="[
                  active ? 'bg-primary text-primary-content' : 'text-base-content',
                  'group flex w-full items-center rounded-md px-2 py-2 text-sm',
                ]"
              >
                Action 1
              </button>
            </MenuItem>
             <MenuItem v-slot="{ active }" disabled>
              <button
                :class="[
                  active ? 'bg-primary text-primary-content' : 'text-base-content',
                   'group flex w-full items-center rounded-md px-2 py-2 text-sm opacity-50 cursor-not-allowed',
                ]"
              >
                Disabled Action
              </button>
            </MenuItem>
          </slot>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue';
import { ChevronDownIcon } from '@heroicons/vue/20/solid';

type DropdownPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

const props = withDefaults(defineProps<{
  buttonText?: string;
  buttonClass?: string | Record<string, boolean> | (string | Record<string, boolean>)[];
  position?: DropdownPosition;
}>(), {
  buttonText: 'Options',
  position: 'bottom-right',
});

const positionClass = computed(() => {
  switch (props.position) {
    case 'bottom-left': return 'left-0 origin-top-left';
    case 'top-right': return 'right-0 bottom-full mb-2 origin-bottom-right';
    case 'top-left': return 'left-0 bottom-full mb-2 origin-bottom-left';
    case 'bottom-right':
    default: return 'right-0 origin-top-right';
  }
});
</script>

<!-- MenuItem Styles are handled mostly via ui-active state with @headlessui/tailwindcss -->
<!-- If not using the plugin, you might need more explicit hover/focus styles -->