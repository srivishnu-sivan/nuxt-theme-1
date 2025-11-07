<template>
  <div class="flex flex-col min-h-screen">
    <AppHeader />
    <main class="flex-grow container mx-auto px-4 py-8">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
// You can import layout-specific components directly if not auto-imported
// import AppHeader from '~/components/layout/AppHeader.vue';
// import AppFooter from '~/components/layout/AppFooter.vue';
</script>

<style scoped>
/* Layout-specific styles if needed */
</style>