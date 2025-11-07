<template>
  <div class="inline-block">
    <!-- Trigger Element -->
    <template v-if="fileType === 'image'">
      <button
        type="button"
        @click="openModal"
        :aria-label="`View image ${fileName || ''}`"
        :class="triggerClass"
      >
        <slot name="trigger">
          <!-- Default trigger content for images -->
          <img v-if="triggerType === 'thumbnail' && thumbnailUrl" :src="thumbnailUrl" :alt="altText || 'Image thumbnail'" class="h-16 w-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity">
          <component v-else-if="triggerType === 'icon'" :is="triggerIconComponent" class="h-6 w-6 text-current" aria-hidden="true" />
          <AppButton v-else :size="buttonSize" :variant="buttonVariant">{{ buttonText }}</AppButton>
        </slot>
      </button>
    </template>

    <template v-else>
       <!-- Use an anchor tag for PDFs and other files -->
      <a
        :href="fileUrl"
        target="_blank"
        rel="noopener noreferrer"
        :download="fileType === 'other' ? (fileName || true) : undefined"
        :aria-label="`Open file ${fileName || ''}`"
        :class="triggerClass"
      >
        <slot name="trigger">
            <!-- Default trigger content for non-images -->
            <img v-if="triggerType === 'thumbnail' && thumbnailUrl" :src="thumbnailUrl" :alt="altText || 'File thumbnail'" class="h-16 w-16 object-cover rounded">
            <component v-else-if="triggerType === 'icon'" :is="triggerIconComponent" class="h-6 w-6 text-current" aria-hidden="true" />
            <AppButton v-else :size="buttonSize" :variant="buttonVariant" :as="triggerType === 'button' ? 'span' : undefined"> <!-- Render button styles on the link -->
                {{ buttonText }}
            </AppButton>
        </slot>
      </a>
    </template>

    <!-- Modal for Images -->
    <AppModal
      v-if="fileType === 'image'"
      v-model="isModalOpen"
      :title="fileName || 'Image Viewer'"
      :size="modalSize"
    >
      <div class="flex justify-center items-center max-h-[85vh]">
        <img
          :src="fileUrl"
          :alt="altText || fileName || 'Image content'"
          class="max-w-full max-h-full object-contain block rounded"
          @error="onImageError"
        />
        <p v-if="imageError" class="text-error">Could not load image.</p>
      </div>
      <template #footer>
        <AppButton @click="closeModal" size="sm" variant="neutral">Close</AppButton>
        <a :href="fileUrl" target="_blank" rel="noopener noreferrer" download class="btn btn-sm btn-secondary">
            Download
        </a>
      </template>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, shallowRef } from 'vue';
import AppModal from './AppModal.vue';
import AppButton from './AppButton.vue';
import { PhotoIcon, DocumentArrowDownIcon, ArrowTopRightOnSquareIcon } from '@heroicons/vue/24/outline'; // Default icons

type FileType = 'image' | 'pdf' | 'other';
type TriggerType = 'button' | 'icon' | 'thumbnail';
type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral' | 'ghost' | 'link';

const props = withDefaults(defineProps<{
  fileUrl: string;
  fileName?: string; // Optional, used for title, download attribute, alt text fallback
  thumbnailUrl?: string; // Optional, for triggerType='thumbnail'
  triggerType?: TriggerType;
  buttonText?: string; // Text if triggerType='button'
  buttonSize?: ButtonSize;
  buttonVariant?: ButtonVariant;
  icon?: any; // Optional custom Vue component for triggerType='icon'
  modalSize?: ModalSize; // Size of the image modal
  altText?: string; // Alt text for images (thumbnail and modal)
}>(), {
  triggerType: 'button',
  buttonText: 'View File',
  buttonSize: 'sm',
  buttonVariant: 'secondary',
  modalSize: '2xl', // Default modal size for images
  icon: null,
});

const isModalOpen = ref(false);
const imageError = ref(false);

const fileExtension = computed(() => {
  try {
    const url = new URL(props.fileUrl);
    const pathParts = url.pathname.split('/');
    const lastPart = pathParts[pathParts.length - 1];
    const ext = lastPart.split('.').pop()?.toLowerCase() || '';
    // Handle potential query params affecting extension detection
    return ext.split('?')[0];
  } catch (e) {
    // Fallback for potentially relative URLs or invalid URLs
    const parts = props.fileUrl.split('.').pop()?.toLowerCase() || '';
    return parts.split('?')[0];
  }
});

const fileType = computed((): FileType => {
  const ext = fileExtension.value;
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico'].includes(ext)) {
    return 'image';
  }
  if (ext === 'pdf') {
    return 'pdf';
  }
  return 'other';
});

const triggerIconComponent = computed(() => {
  if (props.icon) return shallowRef(props.icon); // Use provided icon
  if (props.triggerType !== 'icon') return null;

  switch(fileType.value) {
    case 'image': return shallowRef(PhotoIcon);
    case 'pdf': return shallowRef(ArrowTopRightOnSquareIcon); // Icon indicating opening externally
    case 'other': return shallowRef(DocumentArrowDownIcon); // Icon indicating download
    default: return null;
  }
});

// Determine class for the trigger wrapper (button or link)
// This helps apply consistent styling or remove link defaults
const triggerClass = computed(() => {
   if (fileType.value !== 'image' && props.triggerType === 'button') {
       // If it's a link styled as a button, remove default link styles
       return 'no-underline hover:no-underline focus:no-underline';
   }
   if (fileType.value !== 'image' && props.triggerType === 'icon') {
       // If it's a link styled as an icon
       return 'inline-block text-current hover:text-primary'; // Adjust hover as needed
   }
    if (props.triggerType === 'thumbnail') {
       return 'inline-block'; // Simple wrapper for thumbnail
   }
   // Default or image trigger
   return 'inline-block';
});

function openModal() {
  imageError.value = false; // Reset error state
  isModalOpen.value = true;
}

function closeModal() {
  isModalOpen.value = false;
}

function onImageError() {
    console.error(`FileViewer: Failed to load image: ${props.fileUrl}`);
    imageError.value = true;
}
</script>

<style scoped>
/* Add any specific styles if needed, e.g., for thumbnail hover effects */
/* Basic styling to remove default anchor styling when acting like a button/icon */
a.no-underline {
    text-decoration: none !important;
}
</style>