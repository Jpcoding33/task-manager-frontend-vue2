<template>
  <div class="flex gap-8 overflow-x-auto pb-6">
    <!-- TODO Column -->
    <div
      class="flex-1 min-w-[320px] bg-slate-100 dark:bg-slate-800/50 rounded-2xl !p-4"
    >
      <div class="flex items-center justify-between mb-6">
        <span
          class="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-slate-600 dark:text-slate-300"
        >
          <span
            class="w-3 h-3 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50"
          ></span>
          To Do
          <span
            class="bg-white dark:bg-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
            >{{ columns.TODO.length }}</span
          >
        </span>
        <v-btn
          v-if="canManage"
          icon
          color="slate-400"
          @click="$emit('add-task')"
        >
          <v-icon>mdi-plus-circle-outline</v-icon>
        </v-btn>
      </div>

      <draggable
        class="flex flex-col gap-4 min-h-[500px]"
        :list="columns.TODO"
        group="tasks"
        animation="200"
        ghost-class="opacity-50"
        :move="checkMove"
        @change="$emit('drop', $event, 'TODO')"
        :filter="'.undraggable'"
      >
        <task-card
          v-for="task in columns.TODO"
          :key="task.id"
          :task="task"
          :can-manage="canManage"
          :current-user-id="currentUserId"
          @open-task="$emit('open-task', task)"
        />
        <v-btn
          v-if="canManage"
          block
          text
          color="slate-400"
          class="mt-2 border-dashed border-2 border-slate-200 dark:border-slate-700 py-6"
          @click="$emit('add-task')"
        >
          <v-icon left>mdi-plus</v-icon> Add Task
        </v-btn>
      </draggable>
    </div>

    <!-- IN PROGRESS Column -->
    <div
      class="flex-1 min-w-[320px] bg-slate-100 dark:bg-slate-800/50 rounded-2xl !p-4"
    >
      <div class="flex items-center justify-between mb-6">
        <span
          class="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-slate-600 dark:text-slate-300"
        >
          <span
            class="w-3 h-3 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50"
          ></span>
          In Progress
          <span
            class="bg-white dark:bg-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
            >{{ columns.IN_PROGRESS.length }}</span
          >
        </span>
        <v-btn
          v-if="canManage"
          icon
          color="slate-400"
          @click="$emit('add-task')"
        >
          <v-icon>mdi-plus-circle-outline</v-icon>
        </v-btn>
      </div>

      <draggable
        class="flex flex-col gap-4 min-h-[500px]"
        :list="columns.IN_PROGRESS"
        group="tasks"
        animation="200"
        ghost-class="opacity-50"
        :move="checkMove"
        @change="$emit('drop', $event, 'IN_PROGRESS')"
        :filter="'.undraggable'"
      >
        <task-card
          v-for="task in columns.IN_PROGRESS"
          :key="task.id"
          :task="task"
          :can-manage="canManage"
          :current-user-id="currentUserId"
          @open-task="$emit('open-task', task)"
        />
      </draggable>
    </div>

    <!-- DONE Column -->
    <div
      class="flex-1 min-w-[320px] bg-slate-100 dark:bg-slate-800/50 rounded-2xl !p-4"
    >
      <div class="flex items-center justify-between mb-6">
        <span
          class="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-slate-600 dark:text-slate-300"
        >
          <span
            class="w-3 h-3 rounded-full bg-green-500 shadow-sm shadow-emerald-500/50"
          ></span>
          Done
          <span
            class="bg-white dark:bg-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
            >{{ columns.DONE.length }}</span
          >
        </span>
        <v-btn
          v-if="canManage"
          icon
          color="slate-400"
          @click="$emit('add-task')"
        >
          <v-icon>mdi-plus-circle-outline</v-icon>
        </v-btn>
      </div>

      <draggable
        class="flex flex-col gap-4 min-h-[500px]"
        :list="columns.DONE"
        group="tasks"
        animation="200"
        ghost-class="opacity-50"
        :move="checkMove"
        @change="$emit('drop', $event, 'DONE')"
        :filter="'.undraggable'"
      >
        <task-card
          v-for="task in columns.DONE"
          :key="task.id"
          :task="task"
          :can-manage="canManage"
          :current-user-id="currentUserId"
          @open-task="$emit('open-task', task)"
        />
      </draggable>
    </div>
  </div>
</template>

<script>
import draggable from "vuedraggable";
import TaskCard from "./TaskCard.vue";

export default {
  name: "KanbanBoard",
  components: {
    draggable,
    TaskCard,
  },
  props: {
    tasks: {
      type: Array,
      required: true,
    },
    canManage: {
      type: Boolean,
      default: false,
    },
    currentUserId: {
      type: Number,
      default: null,
    },
  },
  computed: {
    columns() {
      return {
        TODO: this.tasks.filter((task) => task.status == "TODO"),
        IN_PROGRESS: this.tasks.filter((task) => task.status == "IN_PROGRESS"),
        DONE: this.tasks.filter((task) => task.status == "DONE"),
      };
    },
  },
  methods: {
    checkMove(evt) {
      const task = evt.draggedContext.element;
      // Allow managers/owners/admins to move anything
      if (this.canManage) return true;

      // Regular members can only move their own tasks
      const isAssignedToMe =
        task.assignedTo && task.assignedTo.id === this.currentUserId;
      return isAssignedToMe;
    },
  },
};
</script>
