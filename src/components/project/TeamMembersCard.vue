<template>
  <div
    class="glass-card pa-6 border-slate-100 dark:border-slate-800/50 h-full"
    outlined
    elevation="0"
    rounded="xl"
  >
    <h3
      class="text-lg font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2"
    >
      <v-icon color="indigo">mdi-account-group-outline</v-icon> Team Members
    </h3>
    <div
      class="flex flex-col gap-4 max-h-[200px] overflow-y-auto overflow-x-hidden px-1"
    >
      <div
        v-for="member in members"
        :key="member.user.id"
        class="flex items-center gap-3"
      >
        <v-avatar size="36" color="indigo lighten-5">
          <span class="indigo--text font-bold text-sm">{{
            member.user.name[0]
          }}</span>
        </v-avatar>
        <div class="flex-grow min-w-0">
          <div
            class="text-sm font-bold text-slate-900 dark:text-white truncate"
          >
            {{ member.user.name }}
          </div>
          <div class="text-[10px] text-slate-400 uppercase font-black">
            {{ member.role }}
          </div>
        </div>
        <v-btn
          v-if="canManage && member.role !== 'owner'"
          icon
          small
          color="red lighten-2"
          @click="$emit('remove-member', member.user.id)"
        >
          <v-icon small>mdi-delete</v-icon>
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TeamMembersCard",
  props: {
    members: {
      type: Array,
      required: true,
      default: () => [],
    },
    canManage: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
