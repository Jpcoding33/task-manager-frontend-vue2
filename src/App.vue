<template>
  <v-app>
    <router-view />
  </v-app>
</template>

<script>
export default {
  name: "App",
  mounted() {
    const savedTheme = localStorage.getItem("theme") || "light";
    const isDark = savedTheme === "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.documentElement.classList.toggle("dark", isDark);
    this.$vuetify.theme.dark = isDark;
  },
};
</script>

<style>
/* Global resets or app-wide transitions can go here */
#app {
  min-height: 100vh;
}
</style>
