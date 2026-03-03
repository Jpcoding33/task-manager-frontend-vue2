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
              Forgot<span class="text-indigo-500">Password</span>
            </h1>
            <p class="text-slate-500 dark:text-slate-400">
              Enter your email to receive a reset link.
            </p>
          </div>

          <v-form
            v-if="!submitted"
            @submit.prevent="handleForgot"
            v-model="valid"
            ref="form"
          >
            <v-text-field
              v-model="email"
              label="Email"
              placeholder="name@company.com"
              outlined
              dense
              required
              hide-details="auto"
              class="mb-6"
              color="primary"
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
              Send Reset Link
            </v-btn>
          </v-form>

          <div v-else class="text-center">
            <v-icon color="success" size="64" class="mb-4"
              >mdi-email-check-outline</v-icon
            >
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Check your email
            </h3>
            <p class="text-slate-500 dark:text-slate-400 mb-6">
              We've sent a password reset link to
              <span class="font-semibold">{{ email }}</span
              >.
            </p>
            <v-btn
              block
              large
              outlined
              color="primary"
              to="/login"
              class="rounded-lg"
            >
              Back to Login
            </v-btn>
          </div>

          <div
            v-if="!submitted"
            class="mt-8 text-center text-sm text-slate-500 dark:text-slate-400"
          >
            Remember your password?
            <router-link
              to="/login"
              class="font-bold text-indigo-500 no-underline"
              >Sign in</router-link
            >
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
  name: "ForgotView",
  data() {
    return {
      email: "",
      loading: false,
      error: null,
      submitted: false,
      isDark: false,
      valid: false,
    };
  },
  mounted() {
    this.isDark = this.$vuetify.theme.dark;
  },
  methods: {
    async handleForgot() {
      if (!this.valid) return;
      this.loading = true;
      this.error = null;
      try {
        await api.post("/auth/forgot-password", {
          email: this.email,
        });
        this.submitted = true;
      } catch (err) {
        this.error = err.response?.data?.message || "Something went wrong.";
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
