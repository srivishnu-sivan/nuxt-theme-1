<template>
  <div class="form-control">
    <!-- Optional Label -->
    <label v-if="label" :for="inputId" class="label">
      <span class="label-text">{{ label }}</span>
    </label>

    <!-- Drop Zone & Styling Container -->
    <div
      :class="[
        'relative border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200 ease-in-out',
        // Apply focus styling based on the input's focus state via focus-within
        'focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary focus-within:border-primary/50',
        disabled ? 'bg-base-200 opacity-50 cursor-not-allowed' : 'bg-base-100 hover:border-primary/50',
        isDraggingOver && !disabled ? 'border-primary bg-primary/10' : 'border-base-300'
      ]"
      @dragenter.prevent="handleDragEnter"
      @dragover.prevent="handleDragOver"
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop"
      @keydown.enter.space.prevent="openFileDialog" 
      tabindex="0" 
      role="group" 
      :aria-label="label ? label + ' file upload' : 'File upload area'"
      :aria-disabled="disabled"
    >
      <!-- Content inside the drop zone (visually positioned) -->
       <div class="flex flex-col items-center justify-center space-y-2 pointer-events-none">
         <ArrowUpTrayIcon class="h-10 w-10 text-base-content/50" />
        <p class="text-sm font-medium text-primary">
          <span v-if="!disabled">Click to upload or drag and drop</span>
          <span v-else>File upload disabled</span>
        </p>
        <p class="text-xs text-base-content/60">
          <span v-if="accept">{{ fileTypeHint }}</span>
          <span v-if="accept && maxSizeInMB > 0"> ・ </span>
          <span v-if="maxSizeInMB > 0">Max {{ maxSizeInMB }}MB per file</span>
        </p>
      </div>

      <!-- File Input - Overlayed and handles click natively -->
      <input
        :id="inputId"
        ref="inputRef"
        type="file"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="handleInputChange"
        class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        aria-hidden="true"
      />

    </div>

    <!-- File List (Remains the same) -->
    <div v-if="internalFiles.length > 0" class="mt-4 space-y-2">
       <!-- ... File list code is unchanged ... -->
       <p class="text-sm font-medium label-text">Selected file<span v-if="internalFiles.length > 1">s</span>:</p>
       <ul class="space-y-2">
         <li
           v-for="(file, index) in internalFiles"
           :key="file.name + '-' + file.lastModified"
           class="flex items-center justify-between text-sm bg-base-200 p-2 rounded"
         >
           <div class="flex items-center space-x-2 overflow-hidden">
              <DocumentIcon class="h-5 w-5 text-base-content/70 flex-shrink-0" />
             <span class="truncate" :title="file.name">{{ file.name }}</span>
             <span class="text-xs text-base-content/50 flex-shrink-0">({{ formatFileSize(file.size) }})</span>
           </div>
           <button
             v-if="!disabled"
             @click="removeFile(index)"
             type="button"
             class="p-1 -m-1 rounded-full text-error/70 hover:text-error hover:bg-error/10 focus:outline-none focus:ring-1 focus:ring-error focus:ring-offset-1 focus:ring-offset-base-200 flex-shrink-0"
             :aria-label="`Remove ${file.name}`"
           >
             <XMarkIcon class="h-4 w-4" />
           </button>
         </li>
       </ul>
        <AppButton v-if="internalFiles.length > 1 && !disabled" @click="clearFiles" size="xs" variant="ghost" class="text-error">
          Clear all
        </AppButton>
    </div>

    <!-- Error Message (Remains the same) -->
     <label v-if="errorMessage" class="label mt-1">
      <span class="label-text-alt text-error">{{ errorMessage }}</span>
    </label>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { ArrowUpTrayIcon, DocumentIcon, XMarkIcon } from '@heroicons/vue/24/outline';
import AppButton from './AppButton.vue';

interface Props {
  modelValue: File | File[] | null;
  label?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  maxSize?: number;
  maxFiles?: number;
  id?: string; // Allow passing an ID
}

const props = withDefaults(defineProps<Props>(), {
  multiple: false,
  disabled: false,
  maxSize: undefined,
  maxFiles: undefined,
  id: undefined
});

const emit = defineEmits(['update:modelValue', 'error']);

const inputRef = ref<HTMLInputElement | null>(null);
const isDraggingOver = ref(false);
const internalFiles = ref<File[]>([]);
const errorMessage = ref<string | null>(null);

// Generate a unique ID if none is provided for label association
const inputId = computed(() => props.id || `fileupload-${Math.random().toString(36).substring(2, 9)}`);


// --- Sync internal state with v-model ---
// ... (watch function remains the same) ...
watch(() => props.modelValue, (newValue) => {
  // Check if null or undefined explicitly to clear
  if (newValue === null || newValue === undefined) {
       if (internalFiles.value.length > 0) {
            internalFiles.value = []; // Clear if model becomes null/undefined
       }
       return; // Early exit
  }

  if (newValue instanceof File) {
       // Update only if different file or length mismatch
       if (internalFiles.value.length !== 1 || internalFiles.value[0] !== newValue) {
           internalFiles.value = [newValue];
       }
  } else if (Array.isArray(newValue)) {
       // Basic check for array difference
       if (newValue.length !== internalFiles.value.length || !newValue.every((file, i) => file === internalFiles.value[i])) {
           internalFiles.value = [...newValue];
       }
  }
}, { immediate: true, deep: true }); // Use deep watch for arrays


// --- Computed properties ---
// ... (maxSizeInBytes, maxSizeInMB, fileTypeHint remain the same) ...
const maxSizeInBytes = computed(() => props.maxSize);
const maxSizeInMB = computed(() => props.maxSize ? parseFloat((props.maxSize / 1024 / 1024).toFixed(2)) : 0);
const fileTypeHint = computed(() => {
    if (!props.accept) return '';
    return props.accept.replace('image/*', 'Images').replace('audio/*', 'Audio').replace('video/*', 'Video').replace(/\./g, '').toUpperCase();
});


// --- Event Handlers ---

// This function is now ONLY for the keydown listener
function openFileDialog() {
  if (!props.disabled) {
    // Programmatically click the hidden input when Enter/Space is pressed on the container
    inputRef.value?.click();
  }
}

function handleInputChange(event: Event) {
  // ... (remains the same) ...
   const target = event.target as HTMLInputElement;
   if (target.files) {
     processFiles(target.files);
   }
   if(inputRef.value) inputRef.value.value = ''; // Reset input
}

function handleDragEnter(event: DragEvent) {
  // ... (remains the same) ...
   if (props.disabled) return;
   isDraggingOver.value = true;
}

function handleDragOver(event: DragEvent) {
 // ... (remains the same) ...
  if (props.disabled) return;
  event.preventDefault();
  isDraggingOver.value = true;
}

function handleDragLeave(event: DragEvent) {
  // ... (remains the same) ...
  const relatedTarget = event.relatedTarget as Node;
   if (!relatedTarget || !((event.currentTarget as Node)?.contains(relatedTarget))) {
       isDraggingOver.value = false;
   }
}

function handleDrop(event: DragEvent) {
  // ... (remains the same) ...
   if (props.disabled) return;
   isDraggingOver.value = false;
   if (event.dataTransfer?.files) {
     processFiles(event.dataTransfer.files);
   }
}

function processFiles(files: FileList) {
  // ... (remains the same - validation logic) ...
   if (props.disabled) return;

   errorMessage.value = null;
   const filesToAdd: File[] = [];
   const currentFileCount = props.multiple ? internalFiles.value.length : 0;
   let allowedToAddCount = props.multiple ? (props.maxFiles ? props.maxFiles - currentFileCount : Infinity) : 1; // Simplified logic for single

   // If single mode and already have a file, we intend to replace
   const isReplacingSingle = !props.multiple && currentFileCount === 1;

   for (let i = 0; i < files.length; i++) {
       // If we are not in multiple mode, only process the first file dropped/selected
       if (!props.multiple && i > 0) break;

       // Check if we reached the limit for multiple files (excluding the single-replace case)
       if (props.multiple && filesToAdd.length + currentFileCount >= (props.maxFiles ?? Infinity)) {
            handleError(`Maximum file count (${props.maxFiles}) reached. Some files were not added.`);
            break;
       }

       const file = files[i];

       // Validate Type
       if (props.accept && !validateFileType(file, props.accept)) {
           handleError(`File type not allowed: ${file.name}. Allowed: ${fileTypeHint.value}`);
           continue;
       }

       // Validate Size
       if (maxSizeInBytes.value && file.size > maxSizeInBytes.value) {
           handleError(`File size exceeds limit (${maxSizeInMB.value}MB): ${file.name}`);
           continue;
       }

       filesToAdd.push(file);
   }


   if (filesToAdd.length > 0) {
       if (props.multiple) {
           // Append new files, ensuring not to exceed maxFiles
           internalFiles.value = [...internalFiles.value, ...filesToAdd].slice(0, props.maxFiles ?? undefined);
       } else {
           // Replace existing file if single mode
           internalFiles.value = [filesToAdd[0]]; // Always take the first valid file
       }
       emitUpdate();
   }
}

function validateFileType(file: File, accept: string): boolean {
  // ... (remains the same) ...
  const acceptedTypes = accept.split(',').map(t => t.trim().toLowerCase());
   const fileType = file.type.toLowerCase();
   const fileName = file.name.toLowerCase();

   return acceptedTypes.some(type => {
     if (type.startsWith('.')) {
       return fileName.endsWith(type);
     } else if (type.endsWith('/*')) {
       return fileType.startsWith(type.slice(0, -2));
     } else {
       return fileType === type;
     }
   });
}

function removeFile(index: number) {
  // ... (remains the same) ...
   if (props.disabled) return;
   internalFiles.value.splice(index, 1);
   emitUpdate();
   errorMessage.value = null;
}

function clearFiles() {
   // ... (remains the same) ...
    if (props.disabled) return;
    internalFiles.value = [];
    emitUpdate();
    errorMessage.value = null;
 }

function handleError(message: string) {
  // ... (remains the same) ...
   errorMessage.value = message;
   emit('error', message);
}

function emitUpdate() {
  // ... (remains the same) ...
  if (props.multiple) {
     emit('update:modelValue', [...internalFiles.value]);
   } else {
     emit('update:modelValue', internalFiles.value[0] || null);
   }
}

function formatFileSize(bytes: number, decimals = 2): string {
  // ... (remains the same) ...
  if (bytes === 0) return '0 Bytes';
   const k = 1024;
   const dm = decimals < 0 ? 0 : decimals;
   const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
   const i = Math.floor(Math.log(bytes) / Math.log(k));
   return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

</script>