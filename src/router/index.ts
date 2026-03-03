import Vue from "vue";
import VueRouter from "vue-router";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import DashboardLayout from "../layouts/DashboardLayout.vue";
import OverviewView from "../views/OverviewView.vue";
import ForgotView from "../views/ForgotView.vue";
import ResetView from "../views/ResetView.vue";
import ProjectDetailView from "../views/ProjectDetailView.vue";
import ProjectListView from "../views/ProjectListView.vue";
import TaskListView from "../views/TaskListView.vue";

// Placeholder for other views
const Placeholder = {
  template:
    '<div class="pa-8"><h2>Component Placeholder</h2><p>This page is under construction.</p></div>',
};

Vue.use(VueRouter);

const router = new VueRouter({
  mode: "history",
  base: import.meta.env.BASE_URL,
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView,
    },
    {
      path: "/forgot-password",
      name: "forgot-password",
      component: ForgotView,
    },
    {
      path: "/reset-password/:token",
      name: "reset-password",
      component: ResetView,
    },
    {
      path: "/dashboard",
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          redirect: "overview",
        },
        {
          path: "overview",
          name: "dashboard-overview",
          component: OverviewView,
        },
        {
          path: "projects/:id",
          name: "project-detail",
          component: ProjectDetailView,
        },
        {
          path: "projects",
          name: "projects",
          component: ProjectListView,
        },
        {
          path: "tasks",
          name: "tasks",
          component: TaskListView,
        },
        {
          path: "teams",
          name: "teams",
          component: Placeholder,
        },
        {
          path: "users",
          name: "users",
          component: Placeholder,
        },
        {
          path: "analytics",
          name: "analytics",
          component: Placeholder,
        },
        {
          path: "settings",
          name: "settings",
          component: Placeholder,
        },
        {
          path: "profile",
          name: "profile",
          component: Placeholder,
        },
      ],
    },
    {
      path: "/",
      redirect: "/dashboard/overview",
    },
  ],
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!token) {
      next("/login");
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;
