<template>
  <div class="px-4 py-6 px-md-8">
    <v-btn
      text
      color="slate-500"
      class="mb-4 px-0 hover:bg-transparent"
      @click="$router.back()"
    >
      <v-icon left>mdi-arrow-left</v-icon> Back to Projects
    </v-btn>

    <!-- Loading State -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-20">
      <v-progress-circular
        indeterminate
        color="primary"
        size="64"
      ></v-progress-circular>
      <span class="mt-4 text-slate-500">Loading project details...</span>
    </div>

    <!-- Error/No Project State -->
    <div v-else-if="!project" class="text-center py-20">
      <v-icon size="64" color="red lighten-4">mdi-alert-circle-outline</v-icon>
      <p class="mt-4 text-slate-500">
        Project not found or you don't have access.
      </p>
    </div>

    <div v-else>
      <!-- Top Row: Project Info & Team Members -->
      <v-row class="mb-4">
        <v-col cols="12" lg="8">
          <ProjectHeader
            :project="project"
            :can-manage="canManage"
            @add-task="taskDialog = true"
            @add-member="addMemberDialog = true"
            @invite="inviteMember"
          />
        </v-col>

        <v-col cols="12" lg="4">
          <TeamMembersCard
            :members="project.members"
            :can-manage="canManage"
            @remove-member="removeMember"
          />
        </v-col>
      </v-row>

      <!-- Kanban Board -->
      <v-row>
        <v-col cols="12">
          <div class="flex items-center justify-between mb-6">
            <h3
              class="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2"
            >
              <v-icon color="indigo" large>mdi-view-board</v-icon> Project Board
            </h3>
          </div>

          <div v-if="taskLoading" class="py-10 text-center">
            <v-progress-circular
              indeterminate
              color="indigo"
              size="32"
            ></v-progress-circular>
          </div>

          <KanbanBoard
            v-else
            :tasks="tasks"
            :can-manage="canManage"
            :current-user-id="project.currentUserId"
            @open-task="openTaskDetail"
            @add-task="taskDialog = true"
            @drop="onTaskDrop"
          />
        </v-col>
      </v-row>
    </div>

    <!-- Dialogs -->
    <AddMemberDialog
      v-model="addMemberDialog"
      :available-users="availableUsers"
      :loading="addingMember"
      @add-member="addMember"
    />

    <CreateTaskDialog
      v-model="taskDialog"
      :assignees="taskAssignes"
      @close="taskDialog = false"
      @fetch-tasks="fetchTasks"
    />

    <TaskDetailDialog
      v-model="taskDetailDialog"
      :task="selectedTask"
      :project="project"
      :can-manage="canManage"
      @fetch-tasks="fetchTasks"
    />

    <ConfirmDialog
      v-model="confirmRemoveDialog"
      title="Remove Member"
      :message="'Are you sure you want to remove this member from the project?'"
      confirm-text="Remove"
      :loading="removingMember"
      @confirm="handleRemoveConfirm"
    />
  </div>
</template>

<script>
import api from "../utils/api";
import ProjectHeader from "../components/project/ProjectHeader.vue";
import TeamMembersCard from "../components/project/TeamMembersCard.vue";
import KanbanBoard from "../components/project/KanbanBoard.vue";
import AddMemberDialog from "../components/dialogs/AddMemberDialog.vue";
import CreateTaskDialog from "../components/dialogs/CreateTaskDialog.vue";
import TaskDetailDialog from "../components/dialogs/TaskDetailDialog.vue";
import ConfirmDialog from "../components/dialogs/ConfirmDialog.vue";

export default {
  name: "ProjectDetailView",
  components: {
    ProjectHeader,
    TeamMembersCard,
    KanbanBoard,
    AddMemberDialog,
    CreateTaskDialog,
    TaskDetailDialog,
    ConfirmDialog,
  },
  data() {
    return {
      project: null,
      tasks: [],
      loading: true,
      taskLoading: false,
      allUsers: [],

      // Dialog States
      addMemberDialog: false,
      addingMember: false,

      taskDialog: false,

      taskDetailDialog: false,
      selectedTask: null,

      confirmRemoveDialog: false,
      memberToRemove: null,
      removingMember: false,
    };
  },
  computed: {
    canManage() {
      return (
        this.project &&
        ["owner", "admin", "manager"].includes(this.project.myRole)
      );
    },
    availableUsers() {
      if (!this.project || !this.allUsers) return [];
      const memberIds = new Set(this.project.members.map((m) => m.user.id));
      return this.allUsers.filter((u) => !memberIds.has(u.id));
    },
    taskAssignes() {
      if (!this.project) return [];
      const assignes = this.project?.members.filter(
        (m) => m.user.id !== this.project.owner.id,
      );
      return assignes;
    },
  },
  async created() {
    await this.fetchProjectDetail();
    if (this.project) {
      this.fetchTasks();
      if (this.canManage) {
        this.fetchUsers();
      }
    }
  },
  methods: {
    async fetchProjectDetail() {
      this.loading = true;
      try {
        const response = await api.get(`/projects/${this.$route.params.id}`);
        this.project = response.data.data;
      } catch (err) {
        console.error("Failed to fetch project details", err);
      } finally {
        this.loading = false;
      }
    },
    async fetchTasks() {
      this.taskLoading = true;
      try {
        // Fetching more tasks to populate the board properly
        const response = await api.get(
          `/projects/${this.$route.params.id}/tasks?limit=50`,
        );
        const taskData = response.data.data.tasks;

        // Sort tasks: Priority (High > Medium > Low) then Date (Old > New)
        const priorityWeight = { HIGH: 3, MEDIUM: 2, LOW: 1 };
        taskData.sort((a, b) => {
          const pA = priorityWeight[a.priority] || 0;
          const pB = priorityWeight[b.priority] || 0;
          if (pA !== pB) return pB - pA; // Descending priority
          return new Date(a.createdAt) - new Date(b.createdAt); // Ascending date (Oldest first)
        });

        this.tasks = taskData;
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      } finally {
        this.taskLoading = false;
      }
    },
    async onTaskDrop(evt, newStatus) {
      if (evt.added) {
        const task = evt.added.element;

        const taskIndex = this.tasks.findIndex((t) => t.id === task.id);
        if (taskIndex !== -1) {
          this.$set(this.tasks[taskIndex], "status", newStatus);
        }

        try {
          await api.patch(
            `/projects/${this.project.id}/tasks/${task.id}/status`,
            { status: newStatus },
          );
        } catch (err) {
          console.error("Failed to update task status", err);
          this.fetchTasks();
        }
      }
    },
    async fetchUsers() {
      try {
        const response = await api.get("/users");
        this.allUsers = response.data.data;
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    },
    async addMember(userId) {
      this.addingMember = true;
      try {
        await api.post(`/projects/${this.$route.params.id}/members`, {
          members: [{ userId: userId, role: "member" }],
        });

        const user = this.allUsers.find((u) => (u.id || u._id) === userId);
        if (user) {
          const newMember = {
            user: {
              id: user.id || user._id,
              name: user.name,
              email: user.email,
            },
            role: "member",
          };
          this.project.members.push(newMember);
        }

        this.addMemberDialog = false;
      } catch (err) {
        console.error("Failed to add member", err);
      } finally {
        this.addingMember = false;
      }
    },
    async removeMember(userId) {
      this.memberToRemove = userId;
      this.confirmRemoveDialog = true;
    },
    async handleRemoveConfirm() {
      if (!this.memberToRemove) return;

      this.removingMember = true;
      try {
        await api.delete(
          `/projects/${this.$route.params.id}/members/${this.memberToRemove}`,
        );
        this.confirmRemoveDialog = false;
        this.project.members = this.project.members.filter(
          (m) => m.user.id !== this.memberToRemove,
        );

        this.tasks.forEach((task) => {
          if (task.assignedTo && task.assignedTo.id === this.memberToRemove) {
            this.$set(task, "assignedTo", null);
          }
        });
      } catch (err) {
        console.error("Failed to remove member", err);
        alert(err.response?.data?.message || "Failed to remove member");
      } finally {
        this.removingMember = false;
        this.memberToRemove = null;
      }
    },
    async openTaskDetail(task) {
      if (document.activeElement) {
        document.activeElement.blur();
      }

      this.selectedTask = task;
      this.taskDetailDialog = true;
    },
    inviteMember() {
      // Placeholder for future invite functionality
      console.log("Invite member clicked");
    },
  },
};
</script>
