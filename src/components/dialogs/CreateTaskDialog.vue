<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="600">
    <v-card class="pa-8 rounded-2xl">
      <h2 class="text-2xl font-black mb-6">Create New Task</h2>
      <v-form ref="taskForm" v-model="taskValid" @submit.prevent="createTask">
        <v-text-field
          v-model="newTask.title"
          label="Task Title"
          outlined
          required
          :disabled="isLoading"
          :rules="[(v) => !!v || 'Title is required']"
          class="mb-2"
        ></v-text-field>
        <v-textarea
          v-model="newTask.description"
          label="Description"
          outlined
          required
          :disabled="isLoading"
          :rules="[(v) => !!v || 'Description is required']"
          rows="3"
          class="mb-4"
        ></v-textarea>

        <v-row class="mb-4">
          <v-col cols="12" md="4">
            <v-select
              v-model="newTask.priority"
              :items="['LOW', 'MEDIUM', 'HIGH']"
              label="Priority"
              outlined
              :disabled="isLoading"
              hide-details
            ></v-select>
          </v-col>
          <v-col cols="12" md="4">
            <v-select
              v-model="newTask.assignedTo"
              :items="assignees"
              item-text="user.name"
              item-value="user.id"
              label="Assign To"
              outlined
              :disabled="isLoading"
              hide-details
            ></v-select>
          </v-col>
          <v-col cols="12" md="4">
            <v-menu
              v-model="datePickerMenu"
              :close-on-content-click="false"
              :nudge-right="40"
              transition="scale-transition"
              offset-y
              min-width="auto"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="newTask.dueDate"
                  label="Due Date"
                  prepend-inner-icon="mdi-calendar"
                  readonly
                  outlined
                  :disabled="isLoading"
                  hide-details
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-date-picker
                v-model="newTask.dueDate"
                @input="datePickerMenu = false"
                color="primary"
                :disabled="isLoading"
                no-title
              ></v-date-picker>
            </v-menu>
          </v-col>
        </v-row>

        <div class="flex justify-end gap-3 pt-4">
          <v-btn text @click="$emit('input', false)" class="font-bold"
            >Cancel</v-btn
          >
          <v-btn
            color="primary"
            class="bg-accent-gradient white--text px-10"
            elevation="0"
            large
            :loading="isLoading"
            :disabled="!taskValid"
            type="submit"
          >
            Create Task
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script>
import api from "@/utils/api";

export default {
  name: "CreateTaskDialog",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    assignees: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      taskValid: false,
      datePickerMenu: false,
      taskCreating: false,
      newTask: {
        title: "",
        description: "",
        priority: "MEDIUM",
        assignedTo: null,
        dueDate: null,
      },
    };
  },
  computed: {
    isLoading() {
      return this.taskCreating;
    },
  },
  methods: {
    async createTask() {
      if (!this.$refs.taskForm.validate()) return;

      this.taskCreating = true;
      try {
        await api.post(
          `/projects/${this.$route.params.id}/tasks`,
          this.newTask,
        );
        this.resetForm();
        this.$emit("fetch-tasks");
        this.$emit("close");
      } catch (err) {
        console.error("Failed to create task", err);
      } finally {
        this.taskCreating = false;
      }
    },
    resetForm() {
      this.newTask = {
        title: "",
        description: "",
        priority: "MEDIUM",
        assignedTo: null,
        dueDate: null,
      };
      if (this.$refs.taskForm) {
        this.$refs.taskForm.resetValidation();
      }
    },
  },
};
</script>
