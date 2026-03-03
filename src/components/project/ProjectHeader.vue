<template>
  <div class="glass-card pa-8 border-slate-100 dark:border-slate-800/50 h-full">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div class="flex-grow">
        <div class="flex items-center gap-3 mb-2">
          <v-chip
            label
            small
            :color="getRoleColor(project.myRole)"
            class="font-black text-[10px] uppercase"
          >
            {{ project.myRole }}
          </v-chip>
          <span
            class="text-xs text-slate-400 font-bold uppercase tracking-wider"
          >
            Created {{ formatDate(project.createdAt) }}
          </span>
        </div>
        <h1
          class="text-4xl font-black text-slate-900 dark:text-white mb-2 leading-tight"
        >
          {{ project.name }}
        </h1>
        <p
          class="text-lg text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed"
        >
          {{ project.description }}
        </p>
      </div>
      <div class="flex flex-col gap-3 shrink-0" v-if="canManage">
        <v-btn
          color="primary"
          class="bg-accent-gradient white--text px-8 py-6"
          large
          elevation="0"
          @click="$emit('add-task')"
        >
          <v-icon left>mdi-plus</v-icon> Add Task
        </v-btn>
        <div class="flex gap-2">
          <v-btn
            outlined
            color="indigo"
            class="px-6 py-6 dark:border-indigo-500/50 flex-grow"
            large
            elevation="0"
            @click="$emit('add-member')"
          >
            <v-icon left>mdi-account-plus</v-icon> Add Member
          </v-btn>
          <v-btn
            outlined
            color="slate-300"
            class="px-6 py-6 dark:border-slate-700 flex-grow"
            large
            elevation="0"
            @click="$emit('invite')"
          >
            <v-icon left>mdi-email-outline</v-icon> Invite
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProjectHeader",
  props: {
    project: {
      type: Object,
      required: true,
    },
    canManage: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    getRoleColor(role) {
      const colors = {
        owner: "purple lighten-4 purple--text",
        admin: "indigo lighten-4 indigo--text",
        manager: "blue lighten-4 blue--text",
        member: "slate-200 slate-600",
      };
      return colors[role] || "grey lighten-3";
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
  },
};
</script>
