<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="400">
    <div class="glass-card !p-6 border-slate-100 dark:border-slate-800/50">
      <div class="flex items-center gap-3 mb-4">
        <v-avatar color="red lighten-5" size="40">
          <v-icon color="red">mdi-alert-circle-outline</v-icon>
        </v-avatar>
        <h3 class="text-xl font-black text-slate-900 dark:text-white">
          {{ title }}
        </h3>
      </div>

      <p class="text-slate-600 dark:text-slate-400 mb-8">
        {{ message }}
      </p>

      <div class="flex justify-end gap-3">
        <v-btn
          text
          depressed
          class="px-6"
          @click="$emit('input', false)"
          :disabled="loading"
        >
          {{ cancelText }}
        </v-btn>
        <v-btn
          color="red"
          depressed
          class="px-6 white--text"
          @click="$emit('confirm')"
          :loading="loading"
        >
          {{ confirmText }}
        </v-btn>
      </div>
    </div>
  </v-dialog>
</template>

<script>
export default {
  name: "ConfirmDialog",
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    title: {
      type: String,
      default: "Confirm Action",
    },
    message: {
      type: String,
      default: "Are you sure you want to proceed?",
    },
    confirmText: {
      type: String,
      default: "Confirm",
    },
    cancelText: {
      type: String,
      default: "Cancel",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.glass-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 12px;
}

.dark .glass-card {
  background: rgba(15, 23, 42, 0.9);
}
</style>
