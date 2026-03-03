<template>
  <div class="bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
    <sidebar-component
      :drawer.sync="drawer"
      :mini="mini"
      :menu-items="menuItems"
      @logout="handleLogout"
    />

    <navbar-component
      :mini="mini"
      :is-dark="isDark"
      @toggle-mini="mini = !mini"
      @toggle-theme="toggleTheme"
      @logout="handleLogout"
    />

    <!-- Main Content Area -->
    <v-main>
      <v-container
        fluid
        class="pa-0 bg-slate-50 dark:bg-slate-900 min-h-screen"
      >
        <router-view></router-view>
      </v-container>
    </v-main>
  </div>
</template>

<script>
import NavbarComponent from "../components/NavbarComponent.vue";
import SidebarComponent from "../components/SidebarComponent.vue";

export default {
  name: "DashboardLayout",
  components: {
    NavbarComponent,
    SidebarComponent,
  },
  data() {
    return {
      drawer: true,
      mini: false,
      user: null,
      isDark: false,
      menuItems: [
        {
          title: "Dashboard",
          icon: "mdi-view-dashboard-outline",
          to: "/dashboard/overview",
        },
        {
          title: "Organization",
          icon: "mdi-office-building-outline",
          children: [
            { title: "Teams", to: "/dashboard/teams" },
            { title: "Users", to: "/dashboard/users" },
          ],
        },
        {
          title: "Projects",
          icon: "mdi-briefcase-outline",
          to: "/dashboard/projects",
        },
        {
          title: "My Tasks",
          icon: "mdi-check-circle-outline",
          to: "/dashboard/tasks",
        },
        {
          title: "Analytics",
          icon: "mdi-chart-line",
          to: "/dashboard/analytics",
        },
        {
          title: "Settings",
          icon: "mdi-cog-outline",
          to: "/dashboard/settings",
        },
      ],
    };
  },
  mounted() {
    this.isDark = this.$vuetify.theme.dark;
    const savedMini = localStorage.getItem("sidebar-mini");
    if (savedMini !== null) {
      this.mini = savedMini === "true";
    }
  },
  watch: {
    mini(val) {
      localStorage.setItem("sidebar-mini", val);
    },
  },
  methods: {
    handleLogout() {
      this.$authStore.clearUser();
      this.$router.push("/login");
    },
    toggleTheme() {
      this.isDark = !this.isDark;
      this.$vuetify.theme.dark = this.isDark;
      document.documentElement.classList.toggle("dark", this.isDark);
      localStorage.setItem("theme", this.isDark ? "dark" : "light");
    },
  },
};
</script>

<style scoped>
/* Custom scrollbar for glassmorphism vibes */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(99, 102, 241, 0.2);
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(99, 102, 241, 0.4);
}
</style>
