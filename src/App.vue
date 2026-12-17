<template>
  <div :class="{ 'home-background': isHome }">
    <header v-if="isHome" class="text-white">
      <div
        class="mask h-100"
        style="
          background-image: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.7),
            rgba(255, 255, 255, 0)
          );
        "
      >
        <div class="container d-flex justify-content-between py-2">
          <RouterLink to="/" class="navbar-brand text-white">
            <strong>HOTEL</strong>
          </RouterLink>
          <nav class="nav nav-pills">
            <RouterLink to="/" class="nav-link text-white">Главная</RouterLink>
            <RouterLink to="/categories" class="nav-link text-white"
              >Номера</RouterLink
            >
            <RouterLink to="/add-booking" class="nav-link text-white"
              >Бронирование</RouterLink
            >
            <RouterLink v-if="authenticated" to="/manage" class="nav-link text-white"
              >Управление</RouterLink
            >
            <RouterLink v-else to="/login" class="nav-link text-white"
              >Вход</RouterLink
            >
            <a
              v-if="authenticated"
              href="#"
              class="nav-link text-white"
              @click.prevent="signOut"
              >Выход</a
            >
          </nav>
          <form class="my-2" @submit.prevent="findBooking">
            <div class="input-group">
              <input
                v-model="bookingCode"
                class="form-control"
                type="search"
                placeholder="Поиск заявки по коду"
                aria-label="Поиск заявки по коду"
              />
              <div class="input-group-append">
                <button class="btn btn-outline-light" type="submit">
                  Найти
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </header>

    <header v-else class="bg-primary text-white">
      <div class="container d-flex justify-content-between py-2">
        <RouterLink to="/" class="navbar-brand text-white">
          <strong>HOTEL</strong>
        </RouterLink>
        <nav class="nav nav-pills">
          <RouterLink to="/" class="nav-link text-white">Главная</RouterLink>
          <RouterLink to="/categories" class="nav-link text-white"
            >Номера</RouterLink
          >
          <RouterLink to="/add-booking" class="nav-link text-white"
            >Бронирование</RouterLink
          >
          <RouterLink v-if="authenticated" to="/manage" class="nav-link text-white"
            >Управление</RouterLink
          >
          <RouterLink v-else to="/login" class="nav-link text-white"
            >Вход</RouterLink
          >
          <a
            v-if="authenticated"
            href="#"
            class="nav-link text-white"
            @click.prevent="signOut"
            >Выход</a
          >
        </nav>
        <form class="d-flex my-2" @submit.prevent="findBooking">
          <div class="input-group">
            <input
              v-model="bookingCode"
              class="form-control"
              type="search"
              placeholder="Поиск заявки по коду"
              aria-label="Поиск заявки по коду"
            />
            <div class="input-group-append">
              <button class="btn btn-outline-light" type="submit">Найти</button>
            </div>
          </div>
        </form>
      </div>
    </header>

    <main><RouterView :key="$route.fullPath" /></main>
  </div>
</template>

<script>
import { logout, hasSession } from "./services/auth.js";

export default {
  name: "App",
  data() {
    return {
      bookingCode: "",
      authenticated: hasSession(),
    };
  },
  computed: {
    isHome() {
      return this.$route.path === "/";
    },
  },
  created() {},
  mounted() {
    window.addEventListener("hotel:unauthorized", this.onUnauthorized);
  },
  beforeUnmount() {
    window.removeEventListener("hotel:unauthorized", this.onUnauthorized);
  },
  methods: {
    onUnauthorized() {
      this.authenticated = false;
      if (this.$route.meta?.requiresAuth) this.$router.push("/login");
    },
    findBooking() {
      const code = this.bookingCode.trim();
      if (code) this.$router.push({ name: "booking", params: { code } });
    },
    async signOut() {
      await logout();
      this.authenticated = false;
      this.$router.push("/");
    },
  },
};
</script>
