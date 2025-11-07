<template>
  <button
    @click="toggleTheme"
    class="btn btn-ghost btn-sm rounded-full px-2"
    aria-label="Toggle theme"
  >
    <SunIcon v-if="theme === 'dark'" class="h-5 w-5" />
    <MoonIcon v-else class="h-5 w-5" />
  </button>
</template>

<script setup>
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline'; // Or solid
import { useTheme } from '~/composables/useTheme'; // Auto-imported usually

const { theme, toggleTheme } = useTheme();
</script>