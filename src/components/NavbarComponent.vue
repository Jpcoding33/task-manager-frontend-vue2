<template>
  <v-app-bar
    app
    flat
    clipped-left
    class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-black"
    height="70"
    fixed
    z-index="100"
  >
    <div class="flex items-center w-full px-4">
      <!-- Left Side: Logo & Sidebar Toggle -->
      <div class="flex items-center gap-4">
        <div
          class="bg-black/5 dark:bg-white/5 px-4 py-1 rounded-lg border border-slate-200 dark:border-slate-800"
        >
          <h1
            class="text-lg font-black tracking-tighter text-slate-900 dark:text-white"
          >
            PROJECT<span class="text-indigo-500">HUB</span>
          </h1>
        </div>
        <v-btn
          icon
          @click="$emit('toggle-mini')"
          class="text-slate-600 dark:text-slate-400"
        >
          <v-icon>{{ mini ? "mdi-menu" : "mdi-menu-open" }}</v-icon>
        </v-btn>
      </div>

      <v-spacer></v-spacer>

      <!-- Right Side: User Status & Notifications -->
      <div class="flex items-center justify-end gap-2 md:gap-4">
        <v-btn
          icon
          @click="$emit('toggle-theme')"
          class="text-slate-600 dark:text-slate-400"
        >
          <v-icon>{{
            isDark ? "mdi-weather-night" : "mdi-weather-sunny"
          }}</v-icon>
        </v-btn>

        <div class="hidden md:flex flex-col items-end mr-1">
          <span
            class="text-sm font-bold text-slate-900 dark:text-white leading-tight"
          >
            {{ user?.name || "Loading..." }}
          </span>
          <span class="text-[11px] text-slate-500 font-medium">
            {{ user?.email }}
          </span>
        </div>

        <v-badge
          color="red accent-2"
          overlap
          dot
          offset-x="10"
          offset-y="10"
          class="mr-1"
        >
          <v-btn icon class="text-slate-600 dark:text-slate-400">
            <v-icon>mdi-bell-outline</v-icon>
          </v-btn>
        </v-badge>

        <v-menu offset-y nudge-bottom="10" left>
          <template v-slot:activator="{ on, attrs }">
            <v-avatar
              color="indigo lighten-4"
              size="40"
              v-bind="attrs"
              v-on="on"
              class="cursor-pointer border-2 border-white dark:border-slate-800 shadow-sm"
            >
              <span class="indigo--text font-bold">{{
                user?.name?.[0] || "?"
              }}</span>
            </v-avatar>
          </template>
          <v-list class="rounded-xl mt-2 dark:bg-slate-800 py-2" width="220">
            <v-list-item>
              <v-list-item-content>
                <v-list-item-title class="font-bold text-sm text-right pr-2">{{
                  user?.name
                }}</v-list-item-title>
                <v-list-item-subtitle
                  class="text-xs text-slate-500 text-truncate text-right pr-2"
                  >{{ user?.email }}</v-list-item-subtitle
                >
              </v-list-item-content>
            </v-list-item>
            <v-divider class="my-1"></v-divider>
            <v-list-item to="/profile" dense class="justify-end">
              <v-list-item-title class="text-sm font-semibold text-right"
                >My Profile</v-list-item-title
              >
            </v-list-item>
            <v-list-item @click="$emit('logout')" dense class="justify-end">
              <v-list-item-title
                class="text-sm font-semibold red--text text-right"
                >Logout</v-list-item-title
              >
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
    </div>
  </v-app-bar>
</template>

<script>
export default {
  name: "NavbarComponent",
  computed: {
    user() {
      return this.$auth.user;
    },
  },
  props: {
    mini: {
      type: Boolean,
      required: true,
    },
    isDark: {
      type: Boolean,
      required: true,
    },
  },
};
</script>
