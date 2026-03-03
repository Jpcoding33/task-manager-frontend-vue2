<template>
  <div class="px-4 py-6 px-md-8">
    <!-- Header Section -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4"
    >
      <div>
        <h2 class="text-3xl font-black text-slate-900 dark:text-white mb-1">
          Projects
        </h2>
        <p class="text-slate-500 dark:text-slate-400">
          Manage your workspaces and collaborate with your team.
        </p>
      </div>
      <v-btn
        v-if="canManage"
        color="primary"
        class="bg-accent-gradient white--text px-6 py-6"
        large
        elevation="0"
        @click="dialog = true"
      >
        <v-icon left>mdi-plus</v-icon> New Project
      </v-btn>
    </div>

    <!-- Projects Grid -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-20">
      <v-progress-circular
        indeterminate
        color="primary"
        size="64"
      ></v-progress-circular>
      <span class="mt-4 text-slate-500">Loading workspace...</span>
    </div>

    <div
      v-else-if="projects.length === 0"
      class="glass-card !py-20 text-center"
    >
      <v-icon size="64" color="indigo lighten-4"
        >mdi-folder-open-outline</v-icon
      >
      <p class="mt-4 text-slate-500">No active projects found.</p>
      <v-btn v-if="canManage" color="primary" text @click="dialog = true"
        >Create your first project</v-btn
      >
    </div>

    <div v-else>
      <v-row>
        <v-col
          cols="12"
          md="6"
          lg="4"
          v-for="project in projects"
          :key="project.id"
        >
          <v-card
            class="pa-6 flex flex-col h-full transition-all duration-300 cursor-pointer border-slate-100 dark:border-slate-800/50 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1"
            outlined
            elevation="1"
            rounded="xl"
            :to="`/dashboard/projects/${project.id}`"
          >
            <div class="flex justify-between items-start mb-4">
              <v-chip
                label
                small
                :color="getRoleColor(project.myRole)"
                class="font-black text-[10px] uppercase px-2"
              >
                {{ project.myRole }}
              </v-chip>
              <span class="text-[10px] text-slate-400 font-bold">{{
                formatDate(project.createdAt)
              }}</span>
            </div>

            <h4
              class="text-lg font-black text-slate-900 dark:text-white mb-2 line-clamp-1"
            >
              {{ project.name }}
            </h4>
            <p
              class="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 flex-grow leading-relaxed"
            >
              {{ project.description }}
            </p>

            <div
              class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800"
            >
              <div class="flex items-center text-xs text-slate-400 font-bold">
                <v-icon x-small left color="indigo"
                  >mdi-account-multiple</v-icon
                >
                {{ project.membersCount }} TEAM
              </div>
              <v-btn text icon x-small color="indigo">
                <v-icon>mdi-arrow-right</v-icon>
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Pagination -->
      <div v-if="pagination.totalPages > 1" class="mt-12 flex justify-center">
        <v-pagination
          v-model="currentPage"
          :length="pagination.totalPages"
          :total-visible="7"
          color="primary"
          @input="fetchProjects"
          class="custom-pagination"
        ></v-pagination>
      </div>
    </div>

    <!-- New Project Dialog -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card class="pa-6 rounded-xl">
        <h3 class="text-xl font-black mb-4">Start New Project</h3>
        <v-form ref="form" v-model="valid" @submit.prevent="createProject">
          <v-text-field
            v-model="newProject.name"
            label="Project Name"
            placeholder="e.g. Q1 Marketing Campaign"
            outlined
            required
            :rules="[(v) => !!v || 'Name is required']"
            class="mb-2"
          ></v-text-field>
          <v-textarea
            v-model="newProject.description"
            label="Description"
            placeholder="What is this project about?"
            outlined
            required
            :rules="[(v) => !!v || 'Description is required']"
            rows="3"
            class="mb-4"
          ></v-textarea>
          <div class="flex justify-end gap-2">
            <v-btn text @click="dialog = false" class="font-bold">Cancel</v-btn>
            <v-btn
              color="primary"
              class="bg-accent-gradient white--text px-6"
              elevation="0"
              :loading="creating"
              :disabled="!valid"
              type="submit"
            >
              Create Project
            </v-btn>
          </div>
        </v-form>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import api from "../utils/api";

export default {
  name: "ProjectListView",
  data() {
    return {
      projects: [],
      loading: true,
      creating: false,
      dialog: false,
      valid: false,
      currentPage: 1,
      pagination: {},
      newProject: {
        name: "",
        description: "",
      },
    };
  },
  computed: {
    canManage() {
      return ["manager", "admin"].includes(this.$auth.user?.role);
    },
  },
  created() {
    this.fetchProjects();
  },
  methods: {
    async fetchProjects(page = 1) {
      this.loading = true;
      if (typeof page !== "number") page = this.currentPage;
      try {
        const response = await api.get(`/projects?page=${page}&limit=12`);
        this.projects = response.data.data.projects;
        this.pagination = response.data.data.pagination;
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        console.error("Failed to fetch projects", err);
      } finally {
        this.loading = false;
      }
    },
    async createProject() {
      if (!this.$refs.form.validate()) return;

      this.creating = true;
      try {
        await api.post("/projects", this.newProject);
        this.dialog = false;
        this.newProject = { name: "", description: "" };
        this.currentPage = 1;
        await this.fetchProjects();
      } catch (err) {
        console.error("Failed to create project", err);
      } finally {
        this.creating = false;
      }
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    getRoleColor(role) {
      switch (role) {
        case "owner":
          return "indigo lighten-4 indigo--text";
        case "admin":
          return "purple lighten-4 purple--text";
        default:
          return "blue-grey lighten-4 blue-grey--text";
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

.glass-card {
  background: white;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
}
.dark .glass-card {
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.bg-accent-gradient {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%) !important;
}
</style>
