import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import vuetify from "./plugins/vuetify";
import "./assets/global.css";
import { authStore } from "./store/auth";

// Make auth store available globally
Vue.prototype.$auth = authStore.state;
Vue.prototype.$authStore = authStore;

// Attempt to restore session
authStore.fetchUser().then(() => {
  new Vue({
    router,
    vuetify,
    render: (h) => h(App),
  }).$mount("#app");
});
