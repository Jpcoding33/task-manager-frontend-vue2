<template>
  <v-dialog
    :value="value"
    @input="$emit('input', $event)"
    max-width="900"
    content-class="rounded-xl"
  >
    <v-card
      v-if="localTask"
      class="rounded-xl overflow-hidden flex flex-col max-h-[90vh] !p-4"
    >
      <!-- Header -->
      <v-progress-linear
        v-if="isLoading"
        indeterminate
        color="primary"
        height="2"
      ></v-progress-linear>
      <div
        class="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-start"
      >
        <div class="flex-grow pr-4">
          <div class="flex items-center gap-2 mb-3">
            <v-chip
              label
              small
              :color="getPriorityColor"
              class="font-black text-[10px] uppercase tracking-wider"
            >
              {{ localTask.priority }}
            </v-chip>
            <v-menu offset-y v-if="!isEditing && canManage">
              <template v-slot:activator="{ on, attrs }">
                <v-chip
                  label
                  small
                  :disabled="isLoading"
                  :color="getStatusColor"
                  class="font-black text-[10px] uppercase tracking-wider pl-3 pr-2 cursor-pointer"
                  v-bind="attrs"
                  v-on="on"
                >
                  {{ localTask.status.replace("_", " ") }}
                  <v-icon right x-small>mdi-chevron-down</v-icon>
                </v-chip>
              </template>
              <v-list dense>
                <v-list-item
                  v-for="status in ['TODO', 'IN_PROGRESS', 'DONE']"
                  :key="status"
                  @click="updateTaskStatus(status)"
                >
                  <v-list-item-title class="text-xs font-bold uppercase">{{
                    status.replace("_", " ")
                  }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
            <v-chip
              v-else
              label
              small
              :color="getStatusColor"
              class="font-black text-[10px] uppercase tracking-wider"
            >
              {{ localTask.status.replace("_", " ") }}
            </v-chip>
            <v-btn
              v-if="!isEditing && canManage"
              text
              outlined
              :disabled="isLoading"
              small
              color="primary"
              class="px-2"
              @click="startEditing"
            >
              <v-icon left small>mdi-pencil</v-icon> Edit
            </v-btn>
          </div>
          <h2
            v-if="!isEditing"
            class="text-2xl font-black text-slate-900 dark:text-white leading-tight"
          >
            {{ localTask.title }}
          </h2>
          <v-text-field
            v-else
            v-model="editingTask.title"
            dense
            outlined
            :disabled="isLoading"
            hide-details
            class="font-black text-xl"
          ></v-text-field>
        </div>
        <div class="flex items-center justify-end gap-2">
          <v-btn icon @click="$emit('input', false)">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </div>
      </div>

      <div class="flex-grow overflow-hidden flex flex-col h-full">
        <!-- Left: Details -->
        <div
          class="w-full !p-4 overflow-y-auto border-b border-slate-100 dark:border-slate-800"
        >
          <div class="mb-8">
            <h3
              class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3"
            >
              Description
            </h3>
            <p
              v-if="!isEditing"
              class="text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed"
            >
              {{ localTask?.description }}
            </p>
            <v-textarea
              v-else
              v-model="editingTask.description"
              outlined
              :disabled="isLoading"
              rows="4"
              hide-details
            ></v-textarea>
          </div>

          <div class="mb-8" v-if="!isEditing">
            <h3
              class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3"
            >
              Assigned To
            </h3>
            <div class="flex items-center gap-4">
              <v-avatar size="40" color="indigo lighten-5">
                <span class="indigo--text font-bold">{{
                  localTask.assignedTo?.name?.[0] || "?"
                }}</span>
              </v-avatar>
              <div>
                <div class="font-bold text-slate-900 dark:text-white">
                  {{ localTask.assignedTo?.name || "Unassigned" }}
                </div>
                <div class="text-xs text-slate-500">
                  {{ localTask.assignedTo?.email }}
                </div>
              </div>
              <v-menu offset-y v-if="!isEditing && canManage">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    :disabled="isLoading"
                    icon
                    small
                    v-bind="attrs"
                    v-on="on"
                    class="ml-2"
                  >
                    <v-icon small>mdi-pencil</v-icon>
                  </v-btn>
                </template>
                <v-list dense>
                  <v-list-item
                    v-for="member in reassignableMembers"
                    :key="member.user.id"
                    @click="updateTaskAssignee(member.user.id)"
                  >
                    <v-list-item-avatar size="24" color="indigo lighten-5">
                      <span class="indigo--text text-xs">{{
                        member.user.name[0]
                      }}</span>
                    </v-list-item-avatar>
                    <v-list-item-title>{{
                      member.user.name
                    }}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </div>
          </div>

          <div class="mb-8 grid grid-cols-2 gap-4" v-if="isEditing">
            <div>
              <v-select
                v-model="editingTask.assignedTo"
                :items="availableAssignees"
                item-text="user.name"
                item-value="user.id"
                label="Assign To"
                :disabled="isLoading"
                outlined
                dense
                hide-details
              ></v-select>
            </div>
            <div>
              <v-select
                v-model="editingTask.priority"
                :items="['LOW', 'MEDIUM', 'HIGH']"
                label="Priority"
                :disabled="isLoading"
                outlined
                dense
                hide-details
              ></v-select>
            </div>
            <div>
              <v-menu
                v-model="editDatePickerMenu"
                :close-on-content-click="false"
                :nudge-right="40"
                transition="scale-transition"
                offset-y
                min-width="auto"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="editingTask.dueDate"
                    label="Due Date"
                    prepend-inner-icon="mdi-calendar"
                    readonly
                    :disabled="isLoading"
                    outlined
                    dense
                    hide-details
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="editingTask.dueDate"
                  @input="editDatePickerMenu = false"
                  color="primary"
                  no-title
                ></v-date-picker>
              </v-menu>
            </div>
          </div>

          <div class="flex items-center gap-6 mt-6">
            <div class="flex items-center gap-2">
              <v-icon size="20" color="slate-400">mdi-calendar-clock</v-icon>
              <div class="text-sm">
                <div class="text-[10px] font-black text-slate-400 uppercase">
                  Created
                </div>
                <div class="font-bold text-slate-700 dark:text-slate-300">
                  {{ formatDate(localTask.createdAt) }}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <v-icon size="20" color="slate-400">mdi-account-edit</v-icon>
              <div class="text-sm">
                <div class="text-[10px] font-black text-slate-400 uppercase">
                  Reporter
                </div>
                <div class="font-bold text-slate-700 dark:text-slate-300">
                  {{ localTask.createdBy?.name || "Unknown" }}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2" v-if="localTask.dueDate">
              <v-icon size="20" color="slate-400">mdi-calendar-alert</v-icon>
              <div class="text-sm">
                <div class="text-[10px] font-black text-slate-400 uppercase">
                  Due Date
                </div>
                <div class="font-bold text-slate-700 dark:text-slate-300">
                  {{ formatDate(localTask.dueDate) }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Comments Section -->
        <div
          class="bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800 !p-4"
          v-if="!isEditing"
        >
          <div class="mb-4">
            <h3
              class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3"
            >
              Comments
            </h3>
            <div v-if="taskCommentsLoading" class="flex justify-center py-4">
              <v-progress-circular
                indeterminate
                size="24"
                width="2"
                color="indigo"
              ></v-progress-circular>
            </div>
            <div
              v-else-if="taskComments.length === 0"
              class="text-sm text-slate-400 italic text-center py-4"
            >
              No comments yet. Start the discussion!
            </div>
            <div
              v-else
              class="flex flex-col gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar"
            >
              <div
                v-for="comment in taskComments"
                :key="comment.id"
                class="flex gap-3 items-start group"
              >
                <v-avatar size="28" color="indigo lighten-5" class="mt-1">
                  <span class="indigo--text font-bold text-xs">{{
                    comment.author?.name?.[0] || "?"
                  }}</span>
                </v-avatar>
                <div
                  class="flex-grow bg-white dark:bg-slate-800 !p-3 rounded-lg rounded-tl-none border border-slate-100 dark:border-slate-700"
                >
                  <div class="flex items-center justify-between mb-1">
                    <span
                      class="font-bold text-xs text-slate-800 dark:text-white"
                      >{{ comment.author?.name }}</span
                    >
                    <span class="text-[10px] text-slate-400">{{
                      formatDate(comment.createdAt)
                    }}</span>
                  </div>
                  <p class="text-sm text-slate-600 dark:text-slate-300 mb-0">
                    {{ comment.content }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Add Comment -->
          <div class="flex justify-center items-center gap-2 items-end">
            <v-avatar size="32" color="indigo lighten-5">
              <span class="indigo--text font-bold text-xs">{{
                localTask.assignedTo?.name?.[0] || "ME"
              }}</span>
            </v-avatar>
            <v-textarea
              v-model="newComment"
              placeholder="Write a comment..."
              outlined
              dense
              :disabled="isLoading"
              rows="1"
              auto-grow
              hide-details
              class="text-sm"
            >
              <template v-slot:append>
                <v-btn
                  icon
                  small
                  color="primary"
                  :disabled="!newComment.trim()"
                  :loading="isLoading"
                  @click="postComment"
                >
                  <v-icon>mdi-send</v-icon>
                </v-btn>
              </template>
            </v-textarea>
          </div>
        </div>

        <!-- Footer Actions (Edit Mode) -->
        <div
          v-if="isEditing"
          class="border-t border-slate-100 dark:border-slate-800 !p-4 bg-slate-50/50 dark:bg-slate-900/50 flex justify-end gap-2"
        >
          <v-btn text outlined @click="cancelEditing"> Cancel </v-btn>
          <v-btn
            color="primary"
            class="bg-accent-gradient white--text"
            elevation="0"
            :loading="isLoading"
            @click="saveChanges"
          >
            Save Changes
          </v-btn>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import api from "../../utils/api";

export default {
  name: "TaskDetailDialog",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    task: {
      type: Object,
      required: false,
    },
    project: {
      type: Object,
      required: false,
    },
    canManage: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isEditing: false,
      savingTask: false,
      savingComment: false,
      editingTask: {},
      editDatePickerMenu: false,
      newComment: "",
      fetchedTask: null,
      loadingTask: false,
      taskComments: [],
      taskCommentsLoading: false,
    };
  },
  computed: {
    isLoading() {
      return (
        this.loadingTask ||
        this.savingTask ||
        this.savingComment ||
        this.taskCommentsLoading
      );
    },
    localTask() {
      return this.fetchedTask;
    },
    availableAssignees() {
      if (!this.project) return [];
      return this.project.members.filter(
        (m) => m.user.id !== this.project.owner.id,
      );
    },
    reassignableMembers() {
      if (!this.project) return [];
      return this.project.members.filter(
        (m) =>
          m.user.id !== this.project.owner.id &&
          m.user.id !== this.localTask?.assignedTo?.id,
      );
    },
    getPriorityColor() {
      const colors = {
        HIGH: "red lighten-5 !text-red-600 !border !border-red-600",
        MEDIUM: "amber lighten-5 !text-amber-600 !border !border-amber-600",
        LOW: "blue lighten-5 !text-blue-600 !border !border-blue-600",
      };
      return colors[this.localTask.priority] || "grey lighten-4 !text-grey-600";
    },
    getStatusColor() {
      const colors = {
        TODO: "amber darken-2 !text-white  ",
        IN_PROGRESS: "blue darken-2 !text-white",
        DONE: "green darken-2 !text-white",
      };
      return colors[this.localTask.status] || "grey lighten-3";
    },
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return "";
      return new Date(dateStr).toLocaleDateString(undefined, {
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
    startEditing() {
      this.editingTask = JSON.parse(JSON.stringify(this.localTask));
      if (
        this.editingTask.assignedTo &&
        typeof this.editingTask.assignedTo === "object"
      ) {
        this.editingTask.assignedTo = this.editingTask.assignedTo.id;
      }
      this.isEditing = true;
    },
    cancelEditing() {
      this.isEditing = false;
      this.editingTask = {};
    },
    async updateTaskStatus(newStatus) {
      this.savingTask = true;
      try {
        await api.patch(
          `/projects/${this.project.id}/tasks/${this.task.id}/status`,
          { status: newStatus },
        );
        this.fetchedTask = { ...this.fetchedTask, status: newStatus };
        this.$emit("fetch-tasks");
      } catch (err) {
        console.error("Failed to update task status", err);
      } finally {
        this.savingTask = false;
      }
    },
    async updateTaskAssignee(userId) {
      try {
        this.savingTask = true;
        await api.patch(
          `/projects/${this.project.id}/tasks/${this.task.id}/assign`,
          {
            assignedTo: userId,
          },
        );

        const user = this.project.members.find(
          (m) => m.user.id === userId,
        )?.user;
        if (user) {
          this.fetchedTask = { ...this.fetchedTask, assignedTo: user };
          this.$emit("fetch-tasks");
        }
      } catch (err) {
        console.error("Failed to assign task", err);
      } finally {
        this.savingTask = false;
      }
    },
    async postComment() {
      if (!this.newComment.trim()) return;

      this.savingComment = true;
      try {
        await api.post(
          `/projects/${this.project.id}/tasks/${this.task.id}/comments`,
          { content: this.newComment.trim() },
        );
        await this.fetchComments(this.task.id);
      } catch (err) {
        console.error("Failed to add comment", err);
      } finally {
        this.newComment = "";
        this.savingComment = false;
      }
    },
    async saveChanges() {
      this.savingTask = true;
      try {
        if (!this.task || !this.task.id) return;
        const response = await api.put(
          `/projects/${this.project.id}/tasks/${this.task.id}`,
          this.editingTask,
        );
        if (response.data.data) {
          this.fetchedTask = response.data.data;
        }
        this.$emit("fetch-tasks");
      } catch (err) {
        console.error("Failed to update task", err);
      } finally {
        this.savingTask = false;
        this.isEditing = false;
      }
    },
    async fetchTaskDetails(taskId) {
      this.loadingTask = true;
      try {
        const response = await api.get(
          `/projects/${this.project.id}/tasks/${taskId}`,
        );
        this.fetchedTask = response.data.data;
      } catch (err) {
        console.error("Failed to fetch task details", err);
      } finally {
        this.loadingTask = false;
      }
    },
    async fetchComments(taskId) {
      this.taskCommentsLoading = true;
      try {
        const response = await api.get(
          `/projects/${this.project.id}/tasks/${taskId}/comments`,
        );
        this.taskComments = response.data.data.comments;
      } catch (err) {
        console.error("Failed to fetch comments", err);
      } finally {
        this.taskCommentsLoading = false;
      }
    },
  },
  watch: {
    value: {
      immediate: true,
      handler(val) {
        if (val && this.task && this.task.id) {
          this.fetchTaskDetails(this.task.id);
          this.fetchComments(this.task.id);
        }
      },
    },
    // If the task prop updates (e.g. after save), exit edit mode
    task(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.isEditing = false;
        this.savingTask = false;
      }
    },
  },
};
</script>
