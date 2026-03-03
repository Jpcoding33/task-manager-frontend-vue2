import Vue from "vue";
import api from "../utils/api";

const state = Vue.observable({
  user: null,
  isAuthenticated: false,
  loading: true,
});

export const authStore = {
  get state() {
    return state;
  },

  setUser(user) {
    state.user = user;
    state.isAuthenticated = !!user;
    state.loading = false;
  },

  clearUser() {
    state.user = null;
    state.isAuthenticated = false;
    state.loading = false;
    localStorage.removeItem("token");
  },

  async fetchUser() {
    const token = localStorage.getItem("token");
    if (!token) {
      this.clearUser();
      return;
    }

    state.loading = true;
    try {
      const response = await api.get("/auth/my-details");
      this.setUser(response.data.data);
    } catch (err) {
      console.error("Failed to fetch user", err);
      this.clearUser();
    } finally {
      state.loading = false;
    }
  },
};
