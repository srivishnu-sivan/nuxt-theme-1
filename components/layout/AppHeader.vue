<template>
  <header class="bg-base-200 text-base-content shadow-md">
    <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
      <NuxtLink to="/" class="text-xl font-bold text-primary hover:text-primary-hover">
        MyTheme
      </NuxtLink>
      <div class="flex items-center space-x-4">
        <NuxtLink to="/" class="hover:text-primary">Home</NuxtLink>
        <NuxtLink to="/about" class="hover:text-primary">About</NuxtLink>
        <ThemeSwitcher />
      </div>
    </nav>
  </header>
</template>

<script setup>
// Import ThemeSwitcher if not auto-imported
// import ThemeSwitcher from '~/components/ui/ThemeSwitcher.vue';
</script>