<template>
  <div class="space-y-12">
    <h1 class="text-3xl font-bold mb-6 border-b pb-2">Nuxt Tailwind Theme Demo</h1>

    <!-- Buttons Section -->
    <section>
      <h2 class="text-2xl mb-4 font-semibold">Buttons</h2>
      <div class="p-4 border border-base-300 rounded-lg space-y-4">
         <p class="text-sm text-base-content/70">Standard Variants:</p>
         <div class="flex flex-wrap gap-3 items-center">
           <AppButton>Primary</AppButton>
           <AppButton variant="secondary">Secondary</AppButton>
           <AppButton variant="accent">Accent</AppButton>
           <AppButton variant="neutral">Neutral</AppButton>
           <AppButton variant="info">Info</AppButton>
           <AppButton variant="success">Success</AppButton>
           <AppButton variant="warning">Warning</AppButton>
           <AppButton variant="error">Error</AppButton>
         </div>
         <p class="text-sm text-base-content/70">States & Styles:</p>
         <div class="flex flex-wrap gap-3 items-center">
            <AppButton variant="primary" outline>Outline</AppButton>
            <AppButton variant="secondary" ghost>Ghost</AppButton>
            <AppButton variant="accent" link>Link</AppButton>
            <AppButton disabled>Disabled</AppButton>
            <AppButton variant="primary" :loading="true">Loading</AppButton>
         </div>
         <p class="text-sm text-base-content/70">Sizes:</p>
         <div class="flex flex-wrap gap-3 items-center">
           <AppButton size="xs">Extra Small</AppButton>
           <AppButton size="sm">Small</AppButton>
           <AppButton size="md">Medium (Default)</AppButton>
           <AppButton size="lg">Large</AppButton>
         </div>
      </div>
    </section>

    <!-- Cards Section -->
    <section>
        <h2 class="text-2xl mb-4 font-semibold">Cards</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AppCard title="Default Card">
                <p>This is the content of the card. Add more text here to see how it wraps.</p>
                 <template #actions>
                    <AppButton variant="primary" size="sm">Action</AppButton>
                 </template>
            </AppCard>
             <AppCard bordered title="Bordered Card">
                 <template #figure>
                    <img src="https://placehold.co/400x200/6366f1/white?text=Figure" alt="Placeholder Image">
                 </template>
                <p>Card with an image figure and border.</p>
                 <template #actions>
                    <AppButton variant="secondary" outline size="sm">Learn More</AppButton>
                    <AppButton variant="primary" size="sm">Buy Now</AppButton>
                 </template>
            </AppCard>
            <AppCard compact bordered>
                 <template #title>Compact Card Title</template>
                 <p>This card has less padding.</p>
                 <template #actions>
                    <AppButton variant="ghost" size="sm">Details</AppButton>
                 </template>
            </AppCard>
        </div>
    </section>

    <!-- Form Inputs Section -->
     <section>
        <h2 class="text-2xl mb-4 font-semibold">Form Inputs</h2>
        <div class="p-4 border border-base-300 rounded-lg max-w-md space-y-4">
            <AppInput v-model="form.name" label="Your Name" placeholder="e.g., Jane Doe" variant="primary"/>
            <AppInput v-model="form.email" label="Email Address" type="email" placeholder="you@example.com" hint="We'll never share your email." variant="info" />
            <AppInput v-model="form.password" label="Password" type="password" variant="warning"/>
            <AppInput label="Disabled Input" placeholder="Cannot type here" disabled />
            <AppInput v-model="form.search" label="Search" placeholder="Search..." size="sm" variant="secondary" :bordered="false" />
        </div>
         <p class="mt-4 text-xs text-base-content/70 bg-base-200 p-2 rounded inline-block">
            Form State: {{ form }}
         </p>
    </section>

    <!-- Alerts Section -->
     <section>
        <h2 class="text-2xl mb-4 font-semibold">Alerts</h2>
         <div class="p-4 border border-base-300 rounded-lg space-y-4">
            <AppAlert message="This is an informational message." variant="info" dismissible />
            <AppAlert message="Operation completed successfully!" variant="success" :show-icon="true" :duration="5000"/>
            <AppAlert variant="warning" :show-icon="true" dismissible>
                <strong>Warning:</strong> Please check your input before submitting.
            </AppAlert>
             <AppAlert message="An unexpected error occurred." variant="error" />
             <AppAlert message="Just a neutral heads-up." variant="neutral" :show-icon="false" />
             <AppAlert v-model="showAlert" message="This alert controlled with v-model (Dismissible)." variant="accent" dismissible />
             <AppButton @click="showAlert = true" size="sm" v-if="!showAlert">Show Accent Alert</AppButton>
         </div>
    </section>

    <!-- Modal & Alert Dialog Section -->
    <section>
      <h2 class="text-2xl mb-4 font-semibold">Modal & Alert Dialog</h2>
      <div class="p-4 border border-base-300 rounded-lg flex flex-wrap gap-4 items-center">
        <AppButton @click="showBasicModal = true">Open Basic Modal</AppButton>
        <AppButton @click="showLargeModal = true" variant="secondary">Open Large Modal</AppButton>
        <AppButton @click="showConfirmDialog = true" variant="warning">Show Confirm Dialog</AppButton>
        <AppButton @click="showErrorDialog = true" variant="error">Show Error Dialog</AppButton>
      </div>

      <!-- Basic Modal -->
      <AppModal v-model="showBasicModal" title="Basic Modal Title" size="md">
        <p>This is the content for the basic modal. It uses Headless UI for accessibility.</p>
        <template #footer>
          <AppButton @click="showBasicModal = false" variant="ghost" size="sm">Close</AppButton>
          <AppButton @click="showBasicModal = false" variant="primary" size="sm">Okay</AppButton>
        </template>
      </AppModal>

      <!-- Large Modal -->
      <AppModal v-model="showLargeModal" size="2xl" title="Large Modal">
         <p>This modal is larger (2xl).</p>
         <div class="h-64 bg-base-200 mt-4 rounded flex items-center justify-center text-base-content/50">Scrollable content area if needed</div>
         <p class="mt-4">More content...</p>
         <template #footer>
            <AppButton @click="showLargeModal = false" variant="primary" outline size="sm">Got it!</AppButton>
         </template>
      </AppModal>

      <!-- Confirmation Dialog -->
       <AppAlertDialog
         v-model="showConfirmDialog"
         title="Are you sure?"
         message="Do you really want to delete this item? This action cannot be undone."
         variant="warning"
         confirm-text="Yes, delete it"
         cancel-text="No, keep it"
         confirm-variant="error"
         @confirm="handleConfirmDelete"
         @cancel="handleCancelDelete"
       />

       <!-- Error Dialog -->
       <AppAlertDialog
         v-model="showErrorDialog"
         title="Operation Failed"
         message="Could not process your request due to a server error."
         variant="error"
         confirm-text="Okay"
         :show-cancel-button="false"
         confirm-variant="primary"
         size="sm"
         @confirm="showErrorDialog = false"
       />
    </section>

    <!-- Drawer / Sidebar Section -->
    <section>
        <h2 class="text-2xl mb-4 font-semibold">Drawer / Sidebar</h2>
        <div class="p-4 border border-base-300 rounded-lg flex flex-wrap gap-4 items-center">
            <AppButton @click="showLeftDrawer = true">Open Left Drawer (sm)</AppButton>
            <AppButton @click="showRightDrawer = true" variant="secondary">Open Right Drawer (md)</AppButton>
            <AppButton @click="showTopDrawer = true" variant="accent">Open Top Drawer (xs)</AppButton>
            <AppButton @click="showBottomDrawer = true" variant="info">Open Bottom Drawer (sm)</AppButton>
        </div>

        <!-- Left Drawer -->
        <AppDrawer v-model="showLeftDrawer" title="Menu" position="left" size="sm">
            <ul class="space-y-1">
                <li><a href="#" class="block p-3 hover:bg-base-200 rounded -mx-3">Dashboard</a></li>
                <li><a href="#" class="block p-3 hover:bg-base-200 rounded -mx-3">Settings</a></li>
                <li><a href="#" class="block p-3 hover:bg-base-200 rounded -mx-3">Profile</a></li>
            </ul>
            <template #footer>
                <AppButton @click="showLeftDrawer = false" size="sm" variant="ghost">Close Menu</AppButton>
            </template>
        </AppDrawer>

        <!-- Right Drawer -->
         <AppDrawer v-model="showRightDrawer" title="Notifications" size="md">
             <p>Notification 1...</p>
             <div class="h-96"></div> <!-- Placeholder for long content -->
             <p>Notification 2...</p>
         </AppDrawer>

         <!-- Top Drawer -->
         <AppDrawer v-model="showTopDrawer" title="Announcement" position="top" size="xs">
            <p class="text-center py-2">Special offer ends tonight! Use code <code class="bg-accent/20 text-accent px-1 rounded">SAVE20</code>.</p>
         </AppDrawer>

         <!-- Bottom Drawer -->
         <AppDrawer v-model="showBottomDrawer" title="Player Controls" position="bottom" size="sm">
             <div class="flex items-center justify-around py-4">
                 <button class="btn btn-ghost btn-circle">Prev</button>
                 <button class="btn btn-primary btn-circle">Play</button>
                 <button class="btn btn-ghost btn-circle">Next</button>
             </div>
         </AppDrawer>
    </section>

    <!-- Tooltips Section -->
     <section>
        <h2 class="text-2xl mb-4 font-semibold">Tooltips</h2>
         <div class="p-4 border border-base-300 rounded-lg flex flex-wrap gap-8 items-center">
            <AppTooltip text="Tooltip on top" position="top">
                <AppButton size="sm">Top</AppButton>
            </AppTooltip>
            <AppTooltip text="Tooltip on bottom" position="bottom">
                 <span tabindex="0" class="underline decoration-dotted cursor-help p-2 focus:ring rounded">Bottom (Focusable)</span>
            </AppTooltip>
             <AppTooltip text="Tooltip on left" position="left">
                 <AppButton size="sm" variant="secondary" outline>Left</AppButton>
            </AppTooltip>
             <AppTooltip position="right">
                 <template #content> Using <b>HTML</b> content! </template>
                 <AppButton size="sm" variant="accent" ghost>Right (HTML)</AppButton>
            </AppTooltip>
         </div>
     </section>

     <!-- Transitions Section -->
     <section>
        <h2 class="text-2xl mb-4 font-semibold">Transitions</h2>
         <div class="p-4 border border-base-300 rounded-lg space-y-4">
             <div class="flex flex-wrap gap-4 items-center mb-4">
                <AppButton @click="transitionType = 'fade'; showTransitionElement = !showTransitionElement" size="sm"> Fade </AppButton>
                <AppButton @click="transitionType = 'slide-up'; showTransitionElement = !showTransitionElement;" size="sm" variant="secondary"> Slide Up </AppButton>
                <AppButton @click="transitionType = 'slide-left'; showTransitionElement = !showTransitionElement;" size="sm" variant="accent"> Slide Left </AppButton>
                <AppButton @click="transitionType = 'pop'; showTransitionElement = !showTransitionElement;" size="sm" variant="info"> Pop </AppButton>
             </div>
             <div class="min-h-[80px]"> <!-- Container to prevent layout shift -->
                 <AppTransition :show="showTransitionElement" :animation="transitionType">
                    <div class="p-6 bg-primary/10 border border-primary/30 rounded-lg text-primary">
                        This element uses the '{{ transitionType }}' transition.
                    </div>
                 </AppTransition>
             </div>
         </div>
     </section>
      <section>
      <h2 class="text-2xl mb-4 font-semibold">Dropdown & Multiselect</h2>
      <div class="p-4 border border-base-300 rounded-lg flex flex-wrap gap-6 items-center">
         <!-- Simple Dropdown -->
         <AppDropdown button-text="Actions" position="bottom-left">
            <MenuItem v-slot="{ active }">
               <button :class="menuItemClass(active)" @click="logAction('Edit')">
                  <PencilIcon class="mr-2 h-5 w-5" aria-hidden="true" /> Edit
               </button>
            </MenuItem>
            <MenuItem v-slot="{ active }">
               <button :class="menuItemClass(active)" @click="logAction('Duplicate')">
                   <DocumentDuplicateIcon class="mr-2 h-5 w-5" aria-hidden="true" /> Duplicate
               </button>
            </MenuItem>
            <div class="px-1 py-1"> <hr class="border-base-300/50"> </div>
             <MenuItem v-slot="{ active }">
               <button :class="menuItemClass(active, 'text-error')" @click="logAction('Delete')">
                   <TrashIcon class="mr-2 h-5 w-5" aria-hidden="true" /> Delete
               </button>
            </MenuItem>
         </AppDropdown>

         <!-- Multiselect -->
         <div class="w-72">
           <AppMultiselect
              v-model="selectedFrameworks"
              :options="frameworkOptions"
              label="Select Frameworks"
              placeholder="Choose languages..."
              hint="Select one or more options"
           />
           <p class="text-xs mt-1">Selected: {{ selectedFrameworks }}</p>
         </div>
      </div>
    </section>

    <!-- Radio & Checkbox Section -->
     <section>
        <h2 class="text-2xl mb-4 font-semibold">Radio & Checkbox</h2>
        <div class="p-4 border border-base-300 rounded-lg grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Radio Group -->
            <div>
              <AppRadioGroup
                 v-model="selectedPlan"
                 :options="planOptions"
                 label="Choose Plan"
                 hint="Select your preferred subscription tier."
              />
               <p class="text-xs mt-2">Selected Plan: {{ selectedPlan }}</p>
            </div>
             <!-- Checkboxes -->
             <div class="space-y-1">
                 <p class="label"><span class="label-text">Select Features</span></p>
                 <AppCheckbox v-model="features.push" label="Push Notifications" hint="Receive updates directly."/>
                 <AppCheckbox v-model="features.email" label="Email Marketing"/>
                 <AppCheckbox v-model="features.analytics" label="Analytics Integration" disabled/>
                 <AppCheckbox v-model="features.darkMode" label="Dark Mode"/>
                 <p class="text-xs mt-2">Features: {{ features }}</p>
             </div>
        </div>
    </section>

    <!-- Toast Section -->
    <section>
        <h2 class="text-2xl mb-4 font-semibold">Toast Messages</h2>
        <div class="p-4 border border-base-300 rounded-lg flex flex-wrap gap-3 items-center">
            <AppButton @click="showInfoToast" variant="info" size="sm">Info Toast</AppButton>
            <AppButton @click="showSuccessToast" variant="success" size="sm">Success Toast</AppButton>
            <AppButton @click="showWarningToast" variant="warning" size="sm">Warning Toast</AppButton>
            <AppButton @click="showErrorToast" variant="error" size="sm">Error Toast</AppButton>
             <AppButton @click="showPersistentToast" variant="neutral" size="sm">Persistent Neutral</AppButton>
        </div>
        <p class="text-xs mt-2 text-base-content/70">Note: The ToastContainer component must be added to your main layout (app.vue or layouts/default.vue).</p>
    </section>

    <!-- Table Section -->
    <section>
       <h2 class="text-2xl mb-4 font-semibold">Responsive Table</h2>
       <AppTable :headers="tableHeaders" :items="tableItems" item-key="id">
           <!-- Example Slot Usage: Custom rendering for 'status' -->
           <template #cell-status="{ value }">
                <span :class="[
                    'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                    value === 'Active' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                ]">
                   {{ value }}
                </span>
           </template>
            <!-- Example Slot Usage: Actions column -->
            <template #cell-actions="{ item }">
               <AppButton size="xs" variant="ghost" @click="logAction('Edit', item.id)">Edit</AppButton>
            </template>
            <!-- Example Footer Slot -->
             <template #footer>
                <tr>
                   <td colspan="2" class="px-6 py-3">Totals</td>
                   <td class="px-6 py-3 text-right">Some Calc</td>
                   <td colspan="2" class="px-6 py-3"></td>
                </tr>
            </template>
       </AppTable>
    </section>




     <section>
      <h2 class="text-2xl mb-4 font-semibold">File Upload</h2>
      <div class="p-4 border border-base-300 rounded-lg space-y-6">

        <div>
          <p class="mb-2 text-sm font-medium">Single File Upload (Image):</p>
          <AppFileUpload
            v-model="singleFile"
            label="Profile Picture"
            accept="image/*"
            :maxSize="2 * 1024 * 1024"
            @error="handleUploadError"
          />
          <p v-if="singleFile" class="mt-2 text-xs text-success">Selected: {{ singleFile.name }}</p>
        </div>

        <div>
          <p class="mb-2 text-sm font-medium">Multiple File Upload (PDFs, Max 3, Max 5MB):</p>
           <AppFileUpload
            v-model="multipleFiles"
            label="Documents"
            accept=".pdf,application/pdf"
            :maxSize="5 * 1024 * 1024"
            :maxFiles="3"
            multiple
            @error="handleUploadError"
          />
           <p v-if="multipleFiles.length > 0" class="mt-2 text-xs text-success">Selected {{ multipleFiles.length }} file(s).</p>
        </div>

         <div>
          <p class="mb-2 text-sm font-medium">Disabled Upload:</p>
           <AppFileUpload label="Cannot Upload" disabled />
        </div>

         <div v-if="uploadError" class="mt-4 text-sm text-error bg-error/10 p-2 rounded">
             Last Upload Error: {{ uploadError }}
         </div>

      </div>
    </section>

     <!-- File Viewer Section -->
    <section>
        <h2 class="text-2xl mb-4 font-semibold">File Viewer</h2>
        <div class="p-4 border border-base-300 rounded-lg space-y-6">

            <div>
                <h3 class="text-lg mb-2 font-medium">Image Files</h3>
                <div class="flex flex-wrap gap-4 items-center">
                    <FileViewer
                        fileUrl="https://placehold.co/800x600/ec4899/white?text=Sample+Image+1"
                        fileName="pink-placeholder.png"
                        altText="Pink placeholder image"
                        triggerType="button"
                        buttonText="View Image (Button)"
                    />
                     <FileViewer
                        fileUrl="https://placehold.co/600x800/4f46e5/white?text=Sample+Image+2"
                        fileName="purple-placeholder.png"
                        altText="Purple placeholder image"
                        triggerType="icon"
                        modalSize="xl"
                     />
                      <FileViewer
                        fileUrl="https://placehold.co/1200x800/22c55e/white?text=Sample+Image+3"
                        thumbnailUrl="https://placehold.co/100x100/22c55e/white?text=Thumb"
                        fileName="green-placeholder.png"
                        altText="Green placeholder image"
                        triggerType="thumbnail"
                        modalSize="4xl"
                     />
                     <!-- Example with potentially broken URL -->
                      <FileViewer
                        fileUrl="https://placehold.co/invalid-image-url.jpg"
                        fileName="broken-image.jpg"
                        altText="Broken placeholder image"
                        triggerType="button"
                        buttonText="View Broken Image"
                     />
                </div>
            </div>

             <div>
                <h3 class="text-lg mb-2 font-medium">PDF Files</h3>
                <div class="flex flex-wrap gap-4 items-center">
                    <!-- Replace with an actual accessible PDF URL for testing -->
                    <FileViewer
                        fileUrl="/sample.pdf"
                        fileName="Sample Document.pdf"
                        triggerType="button"
                        buttonText="Open PDF (Button)"
                        buttonVariant="info"
                    />
                     <FileViewer
                        fileUrl="/sample.pdf"
                        fileName="Sample Document.pdf"
                        triggerType="icon"
                     />
                     <FileViewer
                        fileUrl="/sample.pdf"
                        fileName="Sample Document.pdf"
                        triggerType="button"
                        buttonText="Open PDF (Link Style)"
                        buttonVariant="link"
                    />
                </div>
                <p class="text-xs mt-2 text-base-content/60">Note: You need a `sample.pdf` file in your `public/` directory for these links to work.</p>
            </div>

            <div>
                <h3 class="text-lg mb-2 font-medium">Other Files (Download)</h3>
                 <div class="flex flex-wrap gap-4 items-center">
                    <!-- Replace with an actual accessible file URL for testing -->
                    <FileViewer
                        fileUrl="/archive.zip"
                        fileName="MyProjectFiles.zip"
                        triggerType="button"
                        buttonText="Download ZIP"
                        buttonVariant="accent"
                    />
                    <FileViewer
                        fileUrl="/document.docx"
                        fileName="Report.docx"
                        triggerType="icon"
                    />
                     <FileViewer
                        fileUrl="/data.csv"
                        fileName="SalesData_Q4.csv"
                        triggerType="thumbnail"
                        thumbnailUrl="https://placehold.co/100x100/64748b/white?text=CSV"
                         altText="CSV File Icon"
                    />
                </div>
                 <p class="text-xs mt-2 text-base-content/60">Note: You need `archive.zip`, `document.docx`, `data.csv` etc. in your `public/` directory for these links/downloads to work.</p>
            </div>

             <div>
                <h3 class="text-lg mb-2 font-medium">Custom Trigger Slot</h3>
                 <div class="flex flex-wrap gap-4 items-center">
                    <FileViewer
                        fileUrl="https://placehold.co/400x400/f97316/white?text=Custom"
                        fileName="custom-trigger-image.png"
                        altText="Custom Trigger Image"
                        modalSize="lg"
                    >
                        <template #trigger>
                            <div class="p-3 border border-dashed border-warning rounded cursor-pointer hover:bg-warning/10 transition">
                                <span class="text-warning font-semibold">Click Me to View Image!</span>
                            </div>
                        </template>
                    </FileViewer>

                    <FileViewer
                        fileUrl="/sample.pdf"
                        fileName="Custom Trigger PDF.pdf"
                    >
                        <template #trigger>
                             <span class="text-info underline cursor-pointer hover:text-info/80">View Important PDF Document</span>
                        </template>
                    </FileViewer>
                 </div>
            </div>

        </div>
    </section>

   


  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { PencilIcon, DocumentDuplicateIcon, TrashIcon } from '@heroicons/vue/20/solid';
import { useToasts } from '~/composables/useToasts';
import { MenuItem } from '@headlessui/vue'
// Icons/Components are auto-imported if needed in <template>

// --- Form State ---
const form = reactive({
  name: '',
  email: '',
  password: '',
  search: '',
});

// --- Alert State ---
const showAlert = ref(true);

// --- Modal & Dialog State ---
const showBasicModal = ref(false);
const showLargeModal = ref(false);
const showConfirmDialog = ref(false);
const showErrorDialog = ref(false);

function handleConfirmDelete() { console.log("Item delete confirmed!"); }
function handleCancelDelete() { console.log("Item delete cancelled."); }

// --- Drawer State ---
const showLeftDrawer = ref(false);
const showRightDrawer = ref(false);
const showTopDrawer = ref(false);
const showBottomDrawer = ref(false);

// --- Transition State ---
const showTransitionElement = ref(false);
const transitionType = ref<'fade' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'pop' | 'none'>('fade');

// --- Dropdown & Multiselect State ---
const selectedFrameworks = ref(['vue']);
const frameworkOptions = [
  { value: 'vue', label: 'Vue.js' },
  { value: 'react', label: 'React' },
  { value: 'angular', label: 'Angular', disabled: true },
  { value: 'svelte', label: 'Svelte' },
];

// Helper for dropdown item class (can be moved to a composable/util)
const menuItemClass = (active: boolean, colorClass = 'text-primary') => [
  active ? `bg-primary/10 ${colorClass}` : 'text-base-content',
  'group flex w-full items-center rounded-md px-2 py-2 text-sm',
];

// --- Radio & Checkbox State ---
const selectedPlan = ref('startup');
const planOptions = [
    { value: 'hobby', label: 'Hobby', description: 'For personal projects' },
    { value: 'startup', label: 'Startup', description: 'For small teams' },
    { value: 'enterprise', label: 'Enterprise', description: 'For large scale needs', disabled: true },
];
const features = reactive({
    push: false,
    email: true,
    analytics: true, // Matches disabled state
    darkMode: false,
});

// --- Toast State & Functions ---
const { info, success, warning, error, addToast } = useToasts(); // Get functions from composable

const showInfoToast = () => info('This is an informational message.', { title: 'Heads up!' });
const showSuccessToast = () => success('Profile updated successfully!');
const showWarningToast = () => warning('Your trial period is ending soon.', { duration: 10000 });
const showErrorToast = () => error('Failed to load data. Please try again.', { title: 'Error' });
const showPersistentToast = () => addToast({ message: 'This toast will stay until closed.', variant: 'neutral', duration: 0 });


// --- Table State ---
const tableHeaders = [
  { key: 'id', label: 'ID', class: 'w-1/12' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'status', label: 'Status', cellClass: 'text-center' }, // Example cell class
  { key: 'actions', label: 'Actions', class: 'text-right' },
];

const tableItems = ref([
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', status: 'Active' },
  { id: 2, name: 'Bob Williams', email: 'bob@example.com', status: 'Inactive' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', status: 'Active' },
  { id: 4, name: 'Diana Davis', email: 'diana@example.com', status: 'Active' },
]);

// --- General Actions ---
const logAction = (action: string, id?: number | string) => {
  console.log(`Action: ${action}`, id ? `ID: ${id}` : '');
  // Optional: Show a toast on action
  // success(`${action} action triggered` + (id ? ` for ID ${id}` : ''));
};

// --- File Upload State ---
const singleFile = ref<File | null>(null);
const multipleFiles = ref<File[]>([]);
const uploadError = ref<string | null>(null);

function handleUploadError(message: string) {
    console.error("Upload Error:", message);
    uploadError.value = message; // Display the last error
}

// --- Other State (Forms, Modals etc.) ---
// const form = reactive({ name: '', email: '', password: '', search: '' });
// const showAlert = ref(true);
// const showBasicModal = ref(false);


const objectOptions = [
  { id: 1, name: 'Alice Wonderland', email: 'alice@example.com', category: 'Fiction' },
  { id: 2, name: 'Bob The Builder', email: 'bob@example.com', category: 'Tools' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', category: 'Comics' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', category: 'Heroes' },
  { id: 5, name: 'Edward Scissorhands', email: 'edward@example.com', category: 'Movies' },
];

const stringOptions = ['Vue', 'React', 'Angular', 'Svelte', 'TailwindCSS', 'JavaScript'];

const selectedIds = ref([2, 4]); // Example: Bob and Diana pre-selected
const selectedObjects = ref([objectOptions[0], objectOptions[3]]); // Example: Alice and Diana
const singleSelectedId = ref(3); // Example: Charlie
const singleSelectedObject = ref(objectOptions[1]); // Example: Bob
const selectedStrings = ref(['Vue', 'TailwindCSS']);
</script>