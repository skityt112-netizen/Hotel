<template>
  <section class="container p-5 border bg-light col-4 mt-4">
    <div class="mb-4 d-flex justify-content-between align-items-center">
      <h2>Добавление менеджера</h2>
    </div>
    <form class="rounded-3" @submit.prevent="submit">
      <div class="mb-3">
        <label>Фамилия</label>
        <input
          v-model="form.surname"
          type="text"
          class="form-control"
          placeholder="Фамилия"
          required
        />
      </div>
      <div class="mb-3">
        <label>Имя</label>
        <input
          v-model="form.name"
          type="text"
          class="form-control"
          placeholder="Имя"
          required
        />
      </div>
      <div class="mb-3">
        <label>Отчество</label>
        <input
          v-model="form.patronymic"
          type="text"
          class="form-control"
          placeholder="Отчество"
        />
      </div>
      <div class="mb-3">
        <label>Логин</label>
        <input
          v-model="form.login"
          type="text"
          class="form-control"
          placeholder="Логин"
          required
        />
      </div>
      <div class="mb-3">
        <label>Пароль</label>
        <input
          v-model="form.password"
          type="password"
          class="form-control"
          placeholder="Пароль"
          required
        />
      </div>
      <div class="mb-3">
        <label>Фото</label>
        <input type="file" class="form-control" @change="selectFile" />
      </div>
      <button class="btn btn-success mt-3" type="submit" :disabled="loading">
        {{ loading ? "Сохраняем…" : "Добавить" }}
      </button>
    </form>
    <p v-if="error" class="alert alert-danger mt-3 mb-0">{{ error }}</p>
  </section>
</template>
<script>
import { apiRequest } from "../services/api.js";
export default {
  name: "AddManagerView",
  data() {
    return {
      form: { surname: "", name: "", patronymic: "", login: "", password: "" },
      photo: null,
      loading: false,
      error: "",
    };
  },
  methods: {
    selectFile(event) {
      this.photo = event.target.files[0] || null;
    },
    async submit() {
      this.loading = true;
      this.error = "";
      const body = new FormData();
      Object.entries(this.form).forEach(([key, value]) =>
        body.append(key, value),
      );
      if (this.photo) body.append("photo_file", this.photo);
      try {
        await apiRequest("Добавление нового менеджера", { body });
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
