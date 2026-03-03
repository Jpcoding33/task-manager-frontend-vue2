<template>
  <v-main>
    <div
      class="min-h-screen flex items-center justify-center bg-accent-gradient p-4"
    >
      <v-card
        class="glass-card w-full max-auto transition-all"
        max-width="450"
        elevation="0"
      >
        <v-card-text class="pa-10">
          <div class="text-center mb-8">
            <h1
              class="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2"
            >
              Reset<span class="text-indigo-500">Password</span>
            </h1>
            <p class="text-slate-500 dark:text-slate-400">
              Enter your new password below.
            </p>
          </div>

          <v-form
            v-if="!success"
            @submit.prevent="handleReset"
            v-model="valid"
            ref="form"
          >
            <v-text-field
              v-model="password"
              label="New Password"
              placeholder="••••••••"
              outlined
              dense
              required
              type="password"
              hide-details="auto"
              class="mb-4"
              color="primary"
              minlength="8"
            ></v-text-field>

            <v-text-field
              v-model="confirmPassword"
              label="Confirm Password"
              placeholder="••••••••"
              outlined
              dense
              required
              type="password"
              hide-details="auto"
              class="mb-6"
              color="primary"
              :rules="[(v) => v === password || 'Passwords must match']"
            ></v-text-field>

            <v-alert
              v-if="error"
              type="error"
              dense
              text
              class="mb-4 rounded-lg"
            >
              {{ error }}
            </v-alert>

            <v-btn
              block
              large
              color="primary"
              class="bg-accent-gradient white--text"
              :loading="loading"
              type="submit"
              elevation="0"
            >
              Reset Password
            </v-btn>
          </v-form>

          <div v-else class="text-center">
            <v-icon color="success" size="64" class="mb-4"
              >mdi-check-circle-outline</v-icon
            >
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Success!
            </h3>
            <p class="text-slate-500 dark:text-slate-400 mb-6">
              Your password has been reset successfully.
            </p>
            <v-btn
              block
              large
              color="primary"
              class="bg-accent-gradient white--text"
              to="/login"
              elevation="0"
            >
              Back to Login
            </v-btn>
          </div>
        </v-card-text>

        <!-- Theme Toggle -->
        <button
          @click="toggleTheme"
          class="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:opacity-80 transition-all font-medium text-xs"
        >
          {{ isDark ? "🌙 Dark" : "☀️ Light" }}
        </button>
      </v-card>
    </div>
  </v-main>
</template>

<script>
import api from "../utils/api";

export default {
  name: "ResetView",
  data() {
    return {
      password: "",
      confirmPassword: "",
      loading: false,
      error: null,
      success: false,
      isDark: false,
      valid: false,
    };
  },
  mounted() {
    this.isDark = this.$vuetify.theme.dark;
  },
  methods: {
    async handleReset() {
      if (!this.valid) return;
      this.loading = true;
      this.error = null;
      try {
        const token = this.$route.params.token;
        await api.post(`/auth/reset-password/${token}`, {
          password: this.password,
        });
        this.success = true;
      } catch (err) {
        this.error =
          err.response?.data?.message ||
          "Failed to reset password. Link might be expired.";
      } finally {
        this.loading = false;
      }
    },
    toggleTheme() {
      this.isDark = !this.isDark;
      this.$vuetify.theme.dark = this.isDark;
      document.documentElement.classList.toggle("dark", this.isDark);
      localStorage.setItem("theme", this.isDark ? "dark" : "light");
    },
  },
};
</script>

<style scoped>
.glass-card {
  border-radius: 24px !important;
}
</style>
