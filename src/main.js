import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import HomeView from "./views/HomeView.vue";
import CategoriesView from "./views/CategoriesView.vue";
import BookingCreateView from "./views/BookingCreateView.vue";
import BookingView from "./views/BookingView.vue";
import LoginView from "./views/LoginView.vue";
import ManageView from "./views/ManageView.vue";
import AddManagerView from "./views/AddManagerView.vue";
import AddPriceView from "./views/AddPriceView.vue";
import CategoryView from "./views/CategoryView.vue";
import NotFoundView from "./views/NotFoundView.vue";
import { hasSession } from "./services/auth.js";
import "./style.css";

const routes = [
  { path: "/", component: HomeView },
  { path: "/categories", component: CategoriesView },
  { path: "/category/:id", component: CategoryView },
  { path: "/add-booking", component: BookingCreateView },
  { path: "/booking/:code?", name: "booking", component: BookingView },
  { path: "/login", component: LoginView },
  { path: "/manage", component: ManageView, meta: { requiresAuth: true } },
  {
    path: "/add-manager",
    component: AddManagerView,
    meta: { requiresAuth: true },
  },
  { path: "/add-price", component: AddPriceView, meta: { requiresAuth: true } },
  { path: "/:pathMatch(.*)*", component: NotFoundView },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !hasSession()) return "/login";
  if (to.path === "/login" && hasSession()) return "/manage";
});

createApp(App).use(router).mount("#app");
