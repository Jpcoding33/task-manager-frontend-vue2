<template>
  <div class="px-4 py-6 px-md-8">
    <!-- Header Section -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4"
    >
      <div>
        <h2 class="text-3xl font-black text-slate-900 dark:text-white mb-1">
          Dashboard Overview
        </h2>
        <p class="text-slate-500 dark:text-slate-400">
          Welcome to your project command center.
        </p>
      </div>
    </div>

    <!-- Stats Section -->
    <v-row class="mb-8" v-if="!loading && stats">
      <v-col cols="12" sm="6" md="3">
        <v-card
          class="stats-card pa-6 relative overflow-hidden"
          elevation="0"
          rounded="xl"
        >
          <div class="absolute right-0 top-0 p-4 opacity-10">
            <v-icon size="80" color="white">mdi-folder-multiple-outline</v-icon>
          </div>
          <div class="relative z-10">
            <div
              class="text-xs font-bold text-white/70 uppercase mb-2 tracking-wider"
            >
              Total Projects
            </div>
            <div class="text-4xl font-black text-white">
              {{ stats.totalProjects }}
            </div>
            <div
              class="mt-4 flex items-center text-xs text-white/80 font-medium"
            >
              <v-icon x-small left color="white">mdi-chart-bar</v-icon>
              Active Workspace
            </div>
          </div>
          <div
            class="absolute inset-0 bg-gradient-to-br from-rose-500 to-pink-600 opacity-90"
          ></div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card
          class="stats-card pa-6 relative overflow-hidden"
          elevation="0"
          rounded="xl"
        >
          <div class="absolute right-0 top-0 p-4 opacity-10">
            <v-icon size="80" color="white"
              >mdi-checkbox-multiple-outline</v-icon
            >
          </div>
          <div class="relative z-10">
            <div
              class="text-xs font-bold text-white/70 uppercase mb-2 tracking-wider"
            >
              Total Tasks
            </div>
            <div class="text-4xl font-black text-white">
              {{ stats.projectTasks.total }}
            </div>
            <div
              class="mt-4 flex items-center text-xs text-white/80 font-medium"
            >
              <v-icon x-small left color="white">mdi-calendar-check</v-icon>
              Across all projects
            </div>
          </div>
          <div
            class="absolute inset-0 bg-gradient-to-br from-slate-600 to-slate-800 opacity-90"
          ></div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card
          class="stats-card pa-6 relative overflow-hidden"
          elevation="0"
          rounded="xl"
        >
          <div class="absolute right-0 top-0 p-4 opacity-10">
            <v-icon size="80" color="white">mdi-progress-clock</v-icon>
          </div>
          <div class="relative z-10">
            <div
              class="text-xs font-bold text-white/70 uppercase mb-2 tracking-wider"
            >
              In Progress
            </div>
            <div class="text-4xl font-black text-white">
              {{ stats.projectTasks.inProgress }}
            </div>
            <div
              class="mt-4 flex items-center text-xs text-white/80 font-medium"
            >
              <v-icon x-small left color="white">mdi-trending-up</v-icon>
              Currently active
            </div>
          </div>
          <div
            class="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-500 opacity-90"
          ></div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card
          class="stats-card pa-6 relative overflow-hidden"
          elevation="0"
          rounded="xl"
        >
          <div class="absolute right-0 top-0 p-4 opacity-10">
            <v-icon size="80" color="white">mdi-check-decagram-outline</v-icon>
          </div>
          <div class="relative z-10">
            <div
              class="text-xs font-bold text-white/70 uppercase mb-2 tracking-wider"
            >
              Completed
            </div>
            <div class="text-4xl font-black text-white">
              {{ stats.projectTasks.done }}
            </div>
            <div
              class="mt-4 flex items-center text-xs text-white/80 font-medium"
            >
              <v-icon x-small left color="white">mdi-trophy-outline</v-icon>
              Successfully finished
            </div>
          </div>
          <div
            class="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-700 opacity-90"
          ></div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import api from "../utils/api";

export default {
  name: "OverviewView",
  data() {
    return {
      stats: null,
      loading: true,
    };
  },
  created() {
    this.fetchData();
  },
  methods: {
    async fetchData() {
      this.loading = true;
      await this.fetchStats();
      this.loading = false;
    },
    async fetchStats() {
      try {
        const response = await api.get("/projects/stats");
        this.stats = response.data.data;
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    },
  },
};
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
