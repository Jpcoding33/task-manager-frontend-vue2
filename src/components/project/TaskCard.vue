<template>
  <v-card
    class="pa-5 transition-all duration-300 border-l-[6px] border-l-amber-500"
    :class="
      canManage || (task.assignedTo && task.assignedTo.id === currentUserId)
        ? '!cursor-grab hover:shadow-lg'
        : 'cursor-pointer opacity-90 undraggable'
    "
    outlined
    elevation="0"
    rounded="lg"
    @click="$emit('open-task', task)"
  >
    <div class="flex items-start justify-between gap-3">
      <div class="flex-grow">
        <div class="flex items-center gap-2 mb-3">
          <v-chip
            x-small
            outlined
            :color="getPriorityColor"
            class="font-black text-[9px] uppercase tracking-wider px-2"
          >
            {{ task.priority }}
          </v-chip>
        </div>
        <h4
          :class="`font-bold text-slate-800 dark:text-white text-base leading-snug mb-4 ${
            isDone ? 'line-through decoration-slate-400' : ''
          }`"
        >
          {{ task.title }}
        </h4>

        <div
          class="flex items-center justify-between mt-2 pt-2 border-t border-slate-50 dark:border-slate-700/50"
        >
          <div class="flex items-center -space-x-2">
            <template v-if="task.assignedTo && task.assignedTo.name">
              <v-tooltip bottom>
                <template v-slot:activator="{ on, attrs }">
                  <v-avatar
                    size="28"
                    color="indigo lighten-4"
                    class="border-2 border-white dark:border-slate-800"
                    v-bind="attrs"
                    v-on="on"
                  >
                    <span class="indigo--text text-[10px] font-black">
                      {{ task.assignedTo.name[0] }}
                    </span>
                  </v-avatar>
                </template>
                <span>Assigned to {{ task.assignedTo.name }}</span>
              </v-tooltip>
            </template>
            <template v-else>
              <v-avatar
                size="28"
                color="slate-100"
                class="border-2 border-white dark:border-slate-800"
              >
                <v-icon x-small color="slate-300"> mdi-account </v-icon>
              </v-avatar>
            </template>
          </div>
          <span
            class="text-[10px] text-slate-400 font-bold flex items-center gap-1.5 uppercase tracking-wide"
          >
            <v-icon x-small color="slate-300"> mdi-calendar-blank </v-icon>
            {{
              new Date(task.createdAt).toLocaleDateString([], {
                month: "short",
                day: "2-digit",
              })
            }}
          </span>
        </div>
      </div>
    </div>
  </v-card>
</template>
<script>
export default {
  name: "TaskCard",
  props: {
    task: {
      type: Object,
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
    isDone: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    getPriorityColor() {
      const colors = {
        HIGH: "red lighten-0 !text-red-500",
        MEDIUM: "amber lighten-0 !text-amber-500",
        LOW: "blue lighten-0 !text-blue-500",
      };
      return colors[this.task.priority] || "grey";
    },
  },
};
</script>
