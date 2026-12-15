import Vue from "vue";
import VueRouter from "vue-router";
import HomeView from "../views/HomeView.vue";
import GraderView from "../views/GraderView.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/grader",
    name: "grader",
    component: GraderView,
  },
  {
    path: "/shop",
    name: "shop",
    component: () => import("@/views/Shop/ShopView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/shop/login",
    name: "login",
    component: () => import("@/views/Shop/LoginView.vue"),
    meta: { guestOnly: true },
  },
  {
    path: "/shop/register",
    name: "register",
    component: () => import("@/views/Shop/Register.vue"),
    meta: { guestOnly: true },
  },
  {
    path: "/shop/:id/add-to-cart",
    name: "add-to-cart",
    component: () => import("@/views/Shop/AddToCart.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/shop/:id/edit",
    name: "edit",
    component: () => import("@/views/Shop/Edit.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/shop/cart",
    name: "cart",
    component: () => import("@/views/Shop/Cart.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/shop/orders",
    name: "order",
    component: () => import("@/views/Shop/Order.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/shop/add",
    name: "add",
    component: () => import("@/views/Shop/Add.vue"),
    meta: { requiresAuth: true },
  },
];

function hasValidToken() {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    if (payload.exp * 1000 > Date.now()) return true;
  } catch (e) {
    console.error("token ไม่ถูกต้อง", e);
  }

  localStorage.removeItem("token");
  return false;
}

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach((to, from, next) => {
  const loggedIn = hasValidToken();

  if (to.meta.requiresAuth && !loggedIn) {
    return next({ name: "login", query: { redirect: to.fullPath } });
  }
  if (to.meta.guestOnly && loggedIn) {
    return next({ name: "shop" });
  }
  next();
});

export default router;
