<template>
  <div class="d-flex justify-content-center mt-5">
    <section class="p-5 border bg-light col-3">
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h2>Вход</h2>
      </div>

      <form class="rounded-3" @submit.prevent="signIn">
        <div class="mb-3">
          <label>Логин</label>
          <input
            v-model="login"
            type="text"
            class="form-control"
            placeholder="Логин"
            autocomplete="username"
            required
          />
        </div>
        <div class="mb-3">
          <label>Пароль</label>
          <input
            v-model="password"
            type="password"
            class="form-control"
            placeholder="Пароль"
            autocomplete="current-password"
            required
          />
        </div>
        <button class="btn btn-success" type="submit" :disabled="loading">
          {{ loading ? "Входим…" : "Войти" }}
        </button>
      </form>

      <p v-if="error" class="alert alert-danger mt-3 mb-0">{{ error }}</p>
    </section>
  </div>
</template>

<script>
import { apiRequest } from "../services/api.js";
import { saveSession } from "../services/auth.js";
export default {
  name: "LoginView",
  data() {
    return { login: "", password: "", loading: false, error: "" };
  },
  methods: {
    async signIn() {
      this.loading = true;
      this.error = "";
      try {
        const response = await apiRequest("Аутентификация менеджера", {
          body: { login: this.login, password: this.password },
          bodyType: "form",
        });
        const token = response.data?.user_token || response.user_token;
        let role = "manager";
        try {
          await apiRequest("Просмотр списка менеджеров", { token });
          role = "admin";
        } catch {
          // Менеджеру список сотрудников недоступен — это нормально.
        }
        saveSession(token, role);
        this.$router.push("/manage");
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
