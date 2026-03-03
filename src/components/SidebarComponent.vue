<template>
  <v-navigation-drawer
    :value="drawer"
    @input="$emit('update:drawer', $event)"
    :mini-variant="mini"
    permanent
    app
    clipped
    class="border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-black"
    width="260"
  >
    <div class="flex flex-col h-full">
      <!-- Navigation Menu -->
      <v-list nav class="flex-grow pt-4">
        <template v-for="(item, i) in menuItems">
          <!-- Nested List -->
          <v-list-group
            v-if="item.children"
            :key="item.title"
            :prepend-icon="item.icon"
            active-class="indigo--text"
            class="mb-1"
          >
            <template v-slot:activator>
              <v-list-item-content>
                <v-list-item-title class="font-semibold text-sm">{{
                  item.title
                }}</v-list-item-title>
              </v-list-item-content>
            </template>

            <v-list-item
              v-for="child in item.children"
              :key="child.title"
              :to="child.to"
              dense
              class="pl-12"
            >
              <v-list-item-title class="text-xs font-medium">{{
                child.title
              }}</v-list-item-title>
            </v-list-item>
          </v-list-group>

          <!-- Single Item -->
          <v-list-item
            v-else
            :key="i"
            :to="item.to"
            active-class="indigo--text bg-indigo-50 dark:bg-indigo-900/20"
            class="mb-1 rounded-lg"
          >
            <v-list-item-icon class="mr-4">
              <v-icon size="22">{{ item.icon }}</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title class="font-semibold text-sm">{{
                item.title
              }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </template>
      </v-list>

      <!-- Sidebar Footer -->
      <div class="pa-4 border-t border-slate-100 dark:border-slate-800">
        <v-btn
          block
          text
          color="red accent-2"
          class="justify-start px-2 mb-2"
          @click="$emit('logout')"
        >
          <v-icon left>mdi-logout</v-icon>
          <span v-if="!mini">Logout</span>
        </v-btn>
        <div v-if="!mini" class="text-center">
          <span class="text-[10px] text-slate-400 font-mono"
            >ProjectHub v1.0.4</span
          >
        </div>
        <div v-else class="text-center">
          <span class="text-[8px] text-slate-400 font-mono">v1.0.4</span>
        </div>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: "SidebarComponent",
  props: {
    drawer: {
      type: Boolean,
      required: true,
    },
    mini: {
      type: Boolean,
      required: true,
    },
    menuItems: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.v-navigation-drawer--mini-variant {
  width: 60px !important;
}
</style>
