import Vue from "vue";
import Vuetify from "vuetify";
import "vuetify/dist/vuetify.min.css";

Vue.use(Vuetify);

export default new Vuetify({
  theme: {
    dark: false, // Default to light
    themes: {
      light: {
        primary: "#6366f1",
        secondary: "#a855f7",
        accent: "#818cf8",
        error: "#ff5252",
        info: "#2196f3",
        success: "#4caf50",
        warning: "#fb8c00",
        background: "#ffffff",
      },
      dark: {
        primary: "#818cf8",
        secondary: "#c084fc",
        accent: "#6366f1",
        background: "#000000",
      },
    },
  },
});
