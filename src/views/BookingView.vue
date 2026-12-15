<template>
  <div class="container w-50 border bg-light mt-5">
    <section class="p-5">
      <div class="d-flex justify-content-between">
        <h2>Информация о заявке</h2>
        <div v-if="code" class="badge bg-primary">
          <h2 class="mb-0">{{ code }}</h2>
        </div>
      </div>

      <form class="d-flex my-3" @submit.prevent="lookup">
        <input
          v-model="inputCode"
          class="form-control me-2"
          type="search"
          placeholder="Код заявки"
          aria-label="Код заявки"
          required
        />
        <button class="btn btn-primary text-nowrap" type="submit" :disabled="loading">
          {{ loading ? "Ищем…" : "Найти заявку" }}
        </button>
      </form>

      <p v-if="error" class="alert alert-danger">{{ error }}</p>

      <template v-if="booking">
        <div v-for="(value, key) in details" :key="key" class="my-2">
          <b>{{ labels[key] || key }}:</b> {{ display(value, key) }}
        </div>
        <div v-if="booking.guests && booking.guests.length" class="mt-4">
          <h5>Гости</h5>
          <table class="table table-sm">
            <thead>
              <tr>
                <th>#</th>
                <th>ФИО</th>
                <th>Дата рождения</th>
                <th>Пол</th>
                <th>Документ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(guest, index) in booking.guests" :key="guest.id || index">
                <td>{{ index + 1 }}</td>
                <td>
                  {{ [guest.surname, guest.name, guest.patronymic].filter(Boolean).join(" ") }}
                </td>
                <td>{{ guest.birthday }}</td>
                <td>{{ guest.gender === "м" ? "Мужской" : "Женский" }}</td>
                <td>
                  {{ guest.document_type }}
                  <span v-if="guest.document_number">— {{ guest.document_number }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <RouterLink class="btn btn-success mt-4" to="/manage"
          >Вернуться</RouterLink
        >
      </template>
      <p v-else-if="!loading && searched" class="alert alert-info">
        Заявка не найдена или сервер не вернул данные.
      </p>
    </section>
  </div>
</template>

<script>
import { apiBase, apiRequest } from "../services/api.js";

export default {
  name: "BookingView",
  data() {
    return {
      inputCode:
        this.$route.params.code ||
        localStorage.getItem("last_booking_code") ||
        "",
      code: "",
      booking: null,
      details: [],
      error: "",
      loading: false,
      searched: false,
      labels: {
        id: "ID",
        code: "Код",
        arr_date: "Дата заезда",
        dep_date: "Дата выезда",
        room_category: "Категория номера",
        email: "Email",
        phone: "Телефон",
        city: "Город",
        status: "Статус",
        booking_status: "Статус",
      },
    };
  },
  created() {
    if (this.inputCode) this.lookup();
  },
  methods: {
    display(value, key) {
      if (key === "status" || key === "booking_status") return this.statusLabel(value);
      return value && typeof value === "object" ? JSON.stringify(value) : value;
    },
    statusLabel(id) {
      return { 1: "Ожидание", 2: "Согласована", 3: "Отклонена" }[Number(id)] || id;
    },
    async lookup() {
      const code = this.inputCode.trim();
      if (!code) return;
      this.loading = true;
      this.error = "";
      this.searched = true;
      this.booking = null;
      this.code = code;
      try {
        const response = await apiRequest("Просмотр заявки", {
          path: `${apiBase}/booking/${encodeURIComponent(code)}`,
        });
        this.booking = response.data || response;
        this.details = [];
        for (const key in this.booking) {
          if (key !== "guests") {
            this.details.push({ key, value: this.booking[key] });
          }
        }
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
