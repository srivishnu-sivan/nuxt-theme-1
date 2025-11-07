<template>
  <div class="w-full overflow-x-auto rounded-lg border border-base-300/60">
    <table class="w-full text-sm text-left text-base-content">
      <thead class="text-xs text-base-content/70 uppercase bg-base-200">
        <tr>
          <th
            v-for="header in headers"
            :key="header.key"
            scope="col"
            class="px-6 py-3"
            :class="header.class"
          >
            <slot :name="`header-${header.key}`" :header="header">
              {{ header.label }}
            </slot>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="items.length === 0">
            <td :colspan="headers.length" class="px-6 py-4 text-center text-base-content/50">
                {{ emptyText }}
            </td>
        </tr>
        <tr
          v-for="(item, index) in items"
          :key="item[itemKey] ?? index"
          class="bg-base-100 border-b border-base-300/60 hover:bg-base-200/50"
          :class="rowClass"
        >
          <td
            v-for="header in headers"
            :key="`${item[itemKey] ?? index}-${header.key}`"
            class="px-6 py-4 w-auto"
            :class="cellClass(header, item)"
            :data-label="header.label" 
          >
            <slot :name="`cell-${header.key}`" :item="item" :value="item[header.key]" :header="header">
               <!-- Default rendering -->
               {{ item[header.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
       <tfoot v-if="$slots.footer" class="text-xs text-base-content/70 bg-base-200 font-semibold">
           <slot name="footer"></slot> <!-- Allows custom <tfoot> content -->
       </tfoot>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface TableHeader {
  key: string; // Corresponds to the key in the item object
  label: string; // Display label for the header
  class?: string | Record<string, boolean> | (string | Record<string, boolean>)[]; // Optional classes for <th>
  cellClass?: string | Record<string, boolean> | ((item: any) => string | Record<string, boolean> | (string | Record<string, boolean>)[]); // Optional classes for <td>
}

interface TableItem {
  [key: string]: any; // Each item is an object
}

const props = withDefaults(defineProps<{
  headers: TableHeader[];
  items: TableItem[];
  itemKey?: string; // Optional: Key to use for unique row :key prop (defaults to index)
  rowClass?: string | Record<string, boolean> | (string | Record<string, boolean>)[];
  emptyText?: string;
}>(), {
    emptyText: 'No items found.',
});

// Function to apply dynamic cell classes
const cellClass = (header: TableHeader, item: TableItem): string | Record<string, boolean> | (string | Record<string, boolean>)[] | undefined => {
    if (typeof header.cellClass === 'function') {
        return header.cellClass(item);
    }
    return header.cellClass;
};

</script>

<style scoped>
/* Basic Responsive Styling: Stack on smaller screens */
/* Hide the header on small screens */
@media (max-width: 767px) { /* Below md breakpoint (adjust if needed) */
  thead {
    @apply hidden;
  }

  tr {
      @apply block border-b border-base-300/60 mb-4;
  }
  /* Last row doesn't need margin */
   tbody tr:last-child {
      @apply mb-0 border-b-0;
   }

  td {
    @apply block text-right px-4 py-3 border-b border-base-300/30;
    /* Bring label to the left */
  }
  td:last-child {
      @apply border-b-0;
  }


  td::before {
    /* Use the data-label attribute for the header text */
    content: attr(data-label);
    @apply float-left font-semibold text-base-content/70 mr-3;
  }
}
/* Style adjustments for the card-like view */
@media (max-width: 767px) {
    /* Example: Make the first cell look more like a title */
    td:first-child {
       /* @apply font-bold text-lg; */ /* Optional: adjust styling */
    }
}

/* Ensure horizontal scroll on the wrapper div takes effect */
div:has(> table) {
    @apply overflow-x-auto;
}
</style>