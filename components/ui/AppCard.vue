<template>
  <div class="card" :class="{ 'card-bordered': bordered, 'card-compact': compact }">
    <figure v-if="$slots.figure" class="card-figure"><slot name="figure"></slot></figure>
    <div class="card-body">
      <h2 v-if="$slots.title || title" class="card-title">
        <slot name="title">{{ title }}</slot>
      </h2>
      <slot /> <!-- Default content slot -->
      <div v-if="$slots.actions" class="card-actions">
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
  bordered?: boolean;
  compact?: boolean;
}
defineProps<Props>();
</script>

<style scoped>
.card {
  @apply bg-base-100 text-base-content rounded-lg shadow-xl overflow-hidden;
  /* Use base-100 or potentially neutral for background depending on preference */
  background-color: rgb(var(--color-base-100)); /* Ensure CSS var takes precedence */
}

.card-bordered {
  @apply border border-base-300;
  border-color: rgb(var(--color-base-300) / 0.4); /* Add some alpha */
}

.card-body {
  @apply p-6; /* Default padding */
}

.card-compact .card-body {
    @apply p-4; /* Reduced padding */
}

.card-title {
  @apply text-xl font-semibold mb-4; /* Adjusted margin */
}
.card-compact .card-title {
    @apply text-lg mb-2;
}


.card-actions {
  @apply flex justify-end items-center space-x-2 mt-4;
}
.card-compact .card-actions {
    @apply mt-2;
}

.card-figure {
    @apply overflow-hidden; /* Prevent image overflow */
}
.card-figure > :deep(img) { /* Style slotted image if needed */
    @apply block w-full h-auto;
}
</style>