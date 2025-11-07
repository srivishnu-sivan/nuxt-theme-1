<template>
  <div>
    <NuxtLayout> <!-- Uses 'default' layout unless overridden by page meta -->
      <NuxtPage /> <!-- Renders the current page -->
    </NuxtLayout>
    <ToastContainer position="bottom-right" />
  </div>
</template>

<script setup>
// The useTheme() composable handles theme initialization client-side
// No need to call it directly here unless managing global state differently
import ToastContainer from '~/components/ui/ToastContainer.vue'
</script>

<style>
/* Global styles if absolutely necessary, prefer assets/css/main.css or Tailwind config */
</style>