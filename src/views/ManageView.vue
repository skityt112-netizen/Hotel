<template>
  <div class="container my-2">
    <section class="py-5">
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h2>Управление заявками на бронирование</h2>
        <button class="btn btn-sm btn-outline-primary" @click="loadAll" :disabled="loading">
          Обновить
        </button>
      </div>

      <p v-if="error" class="alert alert-danger">{{ error }}</p>
      <p v-if="actionMessage" class="alert alert-success">{{ actionMessage }}</p>
      <p v-if="loading" class="alert alert-info">Загружаем…</p>

      <table v-if="bookings.length" class="table align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Код</th>
            <th>Статус</th>
            <th>Заезд</th>
            <th>Выезд</th>
            <th>Категория</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in bookings" :key="row.id">
            <td>{{ index + 1 }}</td>
            <td>{{ row.code }}</td>
            <td>
              <select v-model.number="row._status" class="form-select form-select-sm">
                <option v-for="status in statuses" :key="status.id" :value="status.id">
                  {{ status.label }}
                </option>
              </select>
            </td>
            <td>{{ row.arr_date }}</td>
            <td>{{ row.dep_date }}</td>
            <td>{{ row.room_category }}</td>
            <td class="d-flex gap-2">
              <button
                class="btn btn-outline-success btn-sm"
                :disabled="row._saving"
                @click="saveStatus(row)"
              >
                {{ row._saving ? "…" : "Сохранить" }}
              </button>
              <RouterLink
                class="btn btn-primary btn-sm"
                :to="{ name: 'booking', params: { code: row.code } }"
                >Просмотреть</RouterLink
              >
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else-if="!loading" class="text-muted">Заявок пока нет.</p>
    </section>

    <template v-if="admin">
      <hr />

      <section class="py-5">
        <div class="mb-4 d-flex justify-content-between align-items-center">
          <h2>Управление менеджерами</h2>
          <RouterLink to="/add-manager" class="btn btn-sm btn-success"
            >Добавить менеджера</RouterLink
          >
        </div>

        <table v-if="managers.length" class="table align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>ФИО</th>
              <th>Логин</th>
              <th>Статус</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in managers" :key="row.id">
              <td>{{ index + 1 }}</td>
              <td>{{ fullName(row) }}</td>
              <td>{{ row.login }}</td>
              <td>{{ row.status === "working" ? "Работает" : "Уволен" }}</td>
              <td>
                <button
                  v-if="row.status === 'working'"
                  class="btn btn-outline-danger btn-sm"
                  :disabled="row._saving"
                  @click="dismissManager(row)"
                >
                  {{ row._saving ? "…" : "Уволить" }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-else class="text-muted">Менеджеров пока нет.</p>
      </section>

      <hr />

      <section class="py-5">
        <div class="mb-4 d-flex justify-content-between align-items-center">
          <h2>Управление прайсами</h2>
          <RouterLink to="/add-price" class="btn btn-sm btn-success"
            >Добавить прайс</RouterLink
          >
        </div>

        <table v-if="prices.length" class="table align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Код</th>
              <th>Категория</th>
              <th>Дата начала</th>
              <th>Стоимость</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in prices" :key="row.id">
              <td>{{ index + 1 }}</td>
              <td>{{ row.code }}</td>
              <td>{{ row.room_category }}</td>
              <td>{{ row.start_date }}</td>
              <td>
                <input
                  v-model.number="row._value"
                  type="number"
                  min="0"
                  class="form-control form-control-sm"
                />
              </td>
              <td>
                <button
                  class="btn btn-outline-success btn-sm"
                  :disabled="row._saving"
                  @click="savePrice(row)"
                >
                  {{ row._saving ? "…" : "Сохранить" }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-else class="text-muted">Прайсов пока нет.</p>
      </section>
    </template>
  </div>
</template>
<script>
import { apiBase, apiRequest } from "../services/api.js";
import { getRole, isAdmin } from "../services/auth.js";

const STATUSES = [
  { id: 1, label: "Ожидание" },
  { id: 2, label: "Согласована" },
  { id: 3, label: "Отклонена" },
];

export default {
  name: "ManageView",
  data() {
    return {
      bookings: [],
      managers: [],
      prices: [],
      statuses: STATUSES,
      loading: false,
      error: "",
      actionMessage: "",
      role: getRole(),
      admin: isAdmin(),
    };
  },
  created() {
    this.loadAll();
  },
  methods: {
    fullName(row) {
      return [row.surname, row.name, row.patronymic].filter(Boolean).join(" ");
    },
    toArray(response) {
      const value = response?.data ?? response;
      if (Array.isArray(value)) return value;
      if (value && Array.isArray(value.data)) return value.data;
      if (value && value.items && Array.isArray(value.items)) return value.items;
      return value ? [value] : [];
    },
    statusLabel(id) {
      return (STATUSES.find((status) => status.id === Number(id)) || {}).label || "—";
    },
    async loadAll() {
      this.loading = true;
      this.error = "";
      const requests = [apiRequest("Просмотр всех заявок")];
      if (this.admin) {
        requests.push(
          apiRequest("Просмотр списка менеджеров"),
          apiRequest("Просмотр списка прайсов"),
        );
      }
      const results = await Promise.allSettled(requests);
      if (results[0].status === "fulfilled") {
        this.bookings = this.toArray(results[0].value).map((row) => ({
          ...row,
          _status:
            STATUSES.find((status) => status.label === row.status)?.id ??
            Number(row.status) ??
            STATUSES[0].id,
          _saving: false,
        }));
      } else {
        this.error = results[0].reason.message;
        if (!this.bookings.length) this.bookings = [];
      }
      if (this.admin) {
        if (results[1].status === "fulfilled")
          this.managers = this.toArray(results[1].value).map((row) => ({
            ...row,
            _saving: false,
          }));
        if (results[2].status === "fulfilled")
          this.prices = this.toArray(results[2].value).map((row) => ({
            ...row,
            _value: row.value,
            _saving: false,
          }));
      }
      this.loading = false;
    },
    async saveStatus(row) {
      const statusId = Number(row._status);
      if (!statusId || statusId === Number(row.status)) return;
      row._saving = true;
      this.error = "";
      this.actionMessage = "";
      try {
        await apiRequest("Изменение статуса заявки", {
          path: `${apiBase}/booking/${row.id}`,
          body: { booking_status_id: String(statusId) },
        });
        row.status = this.statusLabel(statusId);
        this.actionMessage = `Статус заявки ${row.code} обновлён.`;
      } catch (error) {
        row._status =
          STATUSES.find((status) => status.label === row.status)?.id ??
          Number(row.status) ??
          row._status;
        this.error = error.message;
      } finally {
        row._saving = false;
      }
    },
    async dismissManager(row) {
      if (!window.confirm(`Уволить сотрудника ${this.fullName(row)}?`)) return;
      row._saving = true;
      this.error = "";
      this.actionMessage = "";
      try {
        await apiRequest("Увольнение менеджера", {
          path: `${apiBase}/user/${row.id}/to-dismiss`,
        });
        row.status = "fired";
        this.actionMessage = `Сотрудник ${this.fullName(row)} уволен.`;
      } catch (error) {
        this.error = error.message;
      } finally {
        row._saving = false;
      }
    },
    async savePrice(row) {
      row._saving = true;
      this.error = "";
      this.actionMessage = "";
      try {
        await apiRequest("Изменение прайса для категории", {
          path: `${apiBase}/price/${row.id}`,
          body: { value: String(row._value) },
        });
        row.value = row._value;
        this.actionMessage = `Прайс ${row.code} обновлён.`;
      } catch (error) {
        this.error = error.message;
      } finally {
        row._saving = false;
      }
    },
  },
};
</script>
