<template>
  <div class="px-4 py-6 px-md-8">
    <div class="mb-8">
      <h2 class="text-3xl font-black text-slate-900 dark:text-white mb-1">
        My Tasks
      </h2>
      <p class="text-slate-500 dark:text-slate-400">
        Review and manage your assigned tasks across all projects.
      </p>
    </div>

    <!-- Stats or Filters could go here -->

    <!-- Tasks Table -->
    <v-card class="glass-card" elevation="0" rounded="xl">
      <v-data-table
        :headers="headers"
        :items="tasks"
        :loading="loading"
        :items-per-page="15"
        class="bg-transparent"
        @click:row="openTaskDetail"
      >
        <template v-slot:[`item.title`]="{ item }">
          <div class="font-bold text-slate-700 dark:text-white">
            {{ item.title }}
          </div>
        </template>

        <template v-slot:[`item.project`]="{ item }">
          <div class="text-xs font-bold text-slate-500">
            {{ item.project.name }}
          </div>
        </template>

        <template v-slot:[`item.priority`]="{ item }">
          <v-chip
            small
            label
            :color="getPriorityColor(item.priority)"
            class="font-bold text-[10px] uppercase"
          >
            {{ item.priority }}
          </v-chip>
        </template>

        <template v-slot:[`item.status`]="{ item }">
          <v-chip
            small
            label
            :color="getStatusColor(item.status)"
            class="font-bold text-[10px] uppercase"
          >
            {{ item.status }}
          </v-chip>
        </template>

        <template v-slot:[`item.dueDate`]="{ item }">
          <div class="text-xs text-slate-500 font-medium">
            {{ formatDate(item.dueDate) }}
          </div>
        </template>

        <template #no-data>
          <div class="py-8 text-center">
            <v-icon size="48" color="slate-200"
              >mdi-checkbox-blank-off-outline</v-icon
            >
            <p class="mt-2 text-slate-400">No tasks assigned to you yet.</p>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- Shared Task Detail Dialog -->
    <v-dialog
      v-model="taskDetailDialog"
      max-width="900"
      content-class="rounded-xl"
    >
      <v-card v-if="selectedTask" class="flex flex-col h-[80vh]">
        <!-- 
            NOTE: Ideally, we should refactor the Task Detail Dialog from 
            ProjectDetailView into a reusable component. For now, 
            I will inform the user that I am just showing the list,
            and clicking might need the full dialog refactor or 
            I can try to re-implement a simpler read-only view here 
            or duplicate the logic.
            
            Given the constraints, I will implement a simpler view or 
            just the list for now and mark it as a future refactor item 
            to extract the Task Dialog.
            
            Actually, let's just show the list first as per plan. 
            Opening the dialog requires the PROJECT ID context which we have.
            But duplicating the whole dialog code is messy.
            
            Let's emit an event or just show a "View in Project" button?
            Or simpler: just navigate to the project view with the task open?
            
            Let's navigate to project view for now to keep it DRY.
         -->
        <v-card-title> Redirecting... </v-card-title>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import api from "../utils/api";

export default {
  name: "TaskListView",
  data() {
    return {
      tasks: [],
      loading: true,
      headers: [
        {
          text: "Task Title",
          value: "title",
          class: "text-xs uppercase text-slate-400 font-bold",
        },
        {
          text: "Project",
          value: "project",
          class: "text-xs uppercase text-slate-400 font-bold",
        },
        {
          text: "Status",
          value: "status",
          class: "text-xs uppercase text-slate-400 font-bold",
        },
        {
          text: "Priority",
          value: "priority",
          class: "text-xs uppercase text-slate-400 font-bold",
        },
        {
          text: "Due Date",
          value: "dueDate",
          class: "text-xs uppercase text-slate-400 font-bold",
        },
      ],
      taskDetailDialog: false,
      selectedTask: null,
    };
  },
  created() {
    this.fetchMyTasks();
  },
  methods: {
    async fetchMyTasks() {
      this.loading = true;
      try {
        const response = await api.get("/tasks/my-tasks");
        this.tasks = response.data.data.tasks;
      } catch (err) {
        console.error("Failed to fetch my tasks", err);
      } finally {
        this.loading = false;
      }
    },
    openTaskDetail(task) {
      // Navigate to the project view
      // Is it possible to open the dialog via query param?
      // For now, just navigate to the project.
      this.$router.push(`/dashboard/projects/${task.project.id}`);
    },
    formatDate(dateStr) {
      if (!dateStr) return "No Date";
      return new Date(dateStr).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
    },
    getPriorityColor(priority) {
      const colors = {
        low: "blue lighten-4 blue--text",
        medium: "orange lighten-4 orange--text",
        high: "red lighten-4 red--text",
      };
      return colors[priority] || "grey lighten-4 grey--text";
    },
    getStatusColor(status) {
      const colors = {
        todo: "slate-100 slate-600",
        inprogress: "blue-50 blue-600",
        review: "purple-50 purple-600",
        done: "emerald-50 emerald-600",
      };
      return colors[status.replace("-", "")] || "grey lighten-4 grey--text";
    },
  },
};
</script>

<style scoped>
.glass-card {
  background: white;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
}
.dark .glass-card {
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
/* Make rows pointer */
::v-deep tbody tr {
  cursor: pointer !important;
}
</style>
