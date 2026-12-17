<template>
  <div class="container w-75 border bg-light mt-5">
    <section class="p-5">
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h2>Заявка на бронирование номера</h2>
      </div>

      <form @submit.prevent="submitBooking">
        <div class="row">
          <div class="col-6 mb-3">
            <!-- Заезд -->
            <div class="form-outline mb-2">
              <label class="form-label">Дата заезда*</label>
              <input
                v-model="form.arr_date"
                type="date"
                class="form-control"
                :min="minimumArrivalDate"
                required
              />
            </div>
          </div>
          <div class="col-6 mb-3">
            <!-- Выезд -->
            <div class="form-outline mb-2">
              <label class="form-label">Дата отъезда*</label>
              <input
                v-model="form.dep_date"
                type="date"
                class="form-control"
                :min="minimumDepartureDate()"
                required
              />
            </div>
          </div>
        </div>

        <div class="form-outline mb-4">
          <div class="row">
            <div
              v-for="room in categories"
              :key="room.id"
              class="col-3"
            >
              <div class="card mb-3">
                <img
                  class="card-img-top"
                  :src="room.photo || fallbackImage"
                  :alt="room.name"
                />
                <div class="card-img-overlay room-card-overlay">
                  <div class="d-flex justify-content-between">
                    <span class="badge bg-info mb-3">{{ room.code }}</span>
                    <input
                      v-model="form.room_category_id"
                      type="radio"
                      class="btn-check"
                      name="category"
                      :id="'category' + room.id"
                      :value="room.id"
                    />
                    <label
                      class="btn btn-outline-warning"
                      :for="'category' + room.id"
                      >Выбрать</label
                    >
                  </div>
                </div>
                <div class="card-body">
                  <p class="card-text">
                    <small class="text-muted">{{ room.code }}</small>
                  </p>
                  <h5 class="card-title">{{ room.name }}</h5>
                  <div class="d-flex flex-row mb-2">
                    <div class="m-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        fill="currentColor"
                        class="bi bi-arrows-angle-expand text-primary"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M5.828 10.172a.5.5 0 0 0-.707 0l-4.096 4.096V11.5a.5.5 0 0 0-1 0v3.975a.5.5 0 0 0 .5.5H4.5a.5.5 0 0 0 0-1H1.732l4.096-4.096a.5.5 0 0 0 0-.707zm4.344-4.344a.5.5 0 0 0 .707 0l4.096-4.096V4.5a.5.5 0 1 0 1 0V.525a.5.5 0 0 0-.5-.5H11.5a.5.5 0 0 0 0 1h2.768l-4.096 4.096a.5.5 0 0 0 0 .707z"
                        ></path>
                      </svg>
                      <small> {{ room.square }} кв.м </small>
                    </div>
                    <div class="m-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        fill="currentColor"
                        class="bi bi-layout-split text-primary"
                        viewBox="0 0 16 16"
                      >
                        <path
                          d="M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3zm8.5-1v12H14a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H8.5zm-1 0H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5.5V2z"
                        />
                      </svg>
                      <small> {{ room.number_of_rooms }} комн. </small>
                    </div>
                    <div class="m-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        fill="currentColor"
                        class="bi bi-people text-primary"
                        viewBox="0 0 16 16"
                      >
                        <path
                          d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816zM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275zM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
                        />
                      </svg>
                      <small> до {{ room.guests }} мест. </small>
                    </div>
                  </div>
                  <div>Свободных номеров: {{ room.number_of_apartments }}</div>
                  <RouterLink
                    class="btn btn-link mt-3 room-details-link"
                    :to="`/category/${room.id}`"
                    >Подробнее</RouterLink
                  >
                </div>
              </div>
            </div>

            <div v-if="!categories.length && !loading" class="col-12">
              <p class="alert alert-info">Категории пока не найдены.</p>
            </div>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <div class="card">
              <div class="card-header bg-secondary bg-opacity-75 text-white">
                <h5 class="card-title mb-0">Контактные данные</h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-4 mb-4">
                    <label class="form-label">Email</label>
                    <input
                      v-model="form.email"
                      type="email"
                      class="form-control"
                      autocomplete="email"
                      required
                    />
                  </div>
                  <div class="col-4 mb-4">
                    <label class="form-label">Телефон</label>
                    <input
                      v-model="form.phone"
                      type="tel"
                      class="form-control"
                      autocomplete="tel"
                      required
                    />
                  </div>
                  <div class="col-4 mb-4">
                    <label class="form-label">Город</label>
                    <input v-model="form.city" type="text" class="form-control" required />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <div
              v-for="(guest, index) in form.guests"
              :key="index"
              class="card mb-3"
            >
              <div
                class="card-header d-flex justify-content-between align-items-center bg-secondary bg-opacity-75 text-white"
              >
                <h5 class="card-title mb-0">Данные гостя №{{ index + 1 }}</h5>
                <button
                  v-if="form.guests.length > 1"
                  type="button"
                  class="btn btn-sm btn-outline-light"
                  @click="removeGuest(index)"
                >
                  Удалить
                </button>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-4 mb-3">
                    <label class="form-label">Фамилия*</label>
                    <input
                      v-model="guest.surname"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-4 mb-3">
                    <label class="form-label">Имя*</label>
                    <input
                      v-model="guest.name"
                      type="text"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-4 mb-3">
                    <label class="form-label">Отчество</label>
                    <input v-model="guest.patronymic" type="text" class="form-control" />
                  </div>
                  <div class="col-4 mb-3">
                    <label class="form-label">Дата рождения*</label>
                    <input
                      v-model="guest.birthday"
                      type="date"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-4 mb-3">
                    <label class="form-label">Пол*</label>
                    <select v-model="guest.gender" class="form-select" required>
                      <option value="м">Мужской</option>
                      <option value="ж">Женский</option>
                    </select>
                  </div>
                  <div class="col-4 mb-3">
                    <label class="form-label">Тип документа*</label>
                    <select
                      v-model="guest.document_type_id"
                      class="form-select"
                      required
                    >
                      <option
                        v-for="type in documentTypes"
                        :key="type.id"
                        :value="type.id"
                      >
                        {{ type.label }}
                      </option>
                    </select>
                  </div>
                  <div class="col-6 mb-3">
                    <label class="form-label">Номер документа</label>
                    <input
                      v-model="guest.document_number"
                      type="text"
                      class="form-control"
                    />
                  </div>
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-outline-secondary" @click="addGuest">
              + Добавить гостя
            </button>
          </div>
        </div>

        <p v-if="price !== null" class="alert alert-info">
          Стоимость проживания: <strong>{{ formatPrice(price) }}</strong>
        </p>
        <p v-if="error" class="alert alert-danger">{{ error }}</p>
        <div
          v-if="bookingCode"
          class="alert alert-success d-flex justify-content-between align-items-center"
        >
          <span>Заявка создана. Код для проверки: <strong>{{ bookingCode }}</strong></span>
          <RouterLink
            class="btn btn-success"
            :to="{ name: 'booking', params: { code: bookingCode } }"
            >Открыть заявку</RouterLink
          >
        </div>

        <div class="d-flex gap-2">
          <button
            type="button"
            class="btn btn-outline-primary"
            :disabled="priceLoading"
            @click="calculatePrice"
          >
            {{ priceLoading ? "Считаем…" : "Узнать стоимость" }}
          </button>
          <button type="submit" class="btn btn-success" :disabled="submitting">
            {{ submitting ? "Отправляем…" : "Бронировать" }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>

<script>
import { apiRequest } from "../services/api.js";

function emptyGuest() {
  return {
    name: "",
    surname: "",
    patronymic: "",
    birthday: "",
    gender: "м",
    document_type_id: 1,
    document_number: "",
  };
}

function dateOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export default {
  name: "BookingCreateView",
  data() {
    return {
      categories: [],
      documentTypes: [
        { id: 1, label: "Паспорт гражданина РФ" },
        { id: 2, label: "Загранпаспорт" },
        { id: 3, label: "Свидетельство о рождении" },
        { id: 4, label: "Военный билет" },
        { id: 5, label: "Иной документ" },
      ],
      form: {
        arr_date: this.$route.query.arr_date || "",
        dep_date: this.$route.query.dep_date || "",
        room_category_id: this.$route.query.category || "",
        email: "",
        phone: "",
        city: "",
        guests: [emptyGuest()],
      },
      price: null,
      priceLoading: false,
      submitting: false,
      loading: true,
      error: "",
      bookingCode: "",
      fallbackImage: `${import.meta.env.BASE_URL}assets/images/placeholder-blue.png`,
      minimumArrivalDate: dateOffset(1),
      defaultDepartureDate: dateOffset(2),
    };
  },
  created() {
    this.form.arr_date = this.form.arr_date || this.minimumArrivalDate;
    this.form.dep_date = this.form.dep_date || this.defaultDepartureDate;
    apiRequest("Просмотр списка категорий номеров")
      .then((response) => {
        this.categories = response.data || response;
        const selectedId = Number(this.form.room_category_id);
        if (
          selectedId &&
          !this.categories.some((category) => Number(category.id) === selectedId)
        ) {
          this.form.room_category_id = "";
          this.error = "Выбранная категория уже недоступна. Выберите номер из списка.";
        }
      })
      .catch((error) => {
        this.error = error.message;
      })
      .finally(() => {
        this.loading = false;
      });
  },
  methods: {
    minimumDepartureDate() {
      const arrival = this.form.arr_date || this.minimumArrivalDate;
      const date = new Date(`${arrival}T00:00:00`);
      date.setDate(date.getDate() + 1);
      return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    },
    addGuest() {
      this.form.guests.push(emptyGuest());
    },
    removeGuest(index) {
      this.form.guests.splice(index, 1);
    },
    formatPrice(value) {
      const amount = Array.isArray(value)
        ? value.reduce(
            (sum, day) => sum + Number(day.value ?? day.price ?? 0),
            0,
          )
        : typeof value === "object"
          ? (value.total ?? value.value ?? value.price)
          : Number(value);
      return Number.isFinite(Number(amount))
        ? new Intl.NumberFormat("ru-RU").format(Number(amount)) + " ₽"
        : JSON.stringify(value);
    },
    toIsoDate(value) {
      if (!value) return "";
      const parts = value.split(".");
      return parts.length === 3 && parts[2].length === 4
        ? `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`
        : value;
    },
    async calculatePrice() {
      this.error = "";
      if (!this.form.room_category_id) {
        this.error = "Выберите существующую категорию номера.";
        return;
      }
      this.priceLoading = true;
      try {
        const response = await apiRequest(
          "Сведения о стоимости проживания по датам",
          {
            method: "POST",
            body: {
              arr_date: this.form.arr_date,
              dep_date: this.form.dep_date,
              room_category_id: Number(this.form.room_category_id),
            },
          },
        );
        this.price = response.data ?? response;
      } catch (error) {
        this.error = error.message;
      } finally {
        this.priceLoading = false;
      }
    },
    async submitBooking() {
      this.error = "";
      this.bookingCode = "";
      if (!this.form.room_category_id) {
        this.error = "Выберите категорию номера.";
        return;
      }
      const incompleteGuest = this.form.guests.findIndex(
        (guest) =>
          !guest.name.trim() ||
          !guest.surname.trim() ||
          !guest.birthday ||
          !guest.gender ||
          !guest.document_type_id,
      );
      if (incompleteGuest !== -1) {
        this.error = `Заполните обязательные поля гостя №${incompleteGuest + 1}.`;
        return;
      }
      this.submitting = true;
      try {
        const guests = this.form.guests.map((guest) => ({
          name: guest.name.trim(),
          surname: guest.surname.trim(),
          ...(guest.patronymic.trim()
            ? { patronymic: guest.patronymic.trim() }
            : {}),
          birthday: this.toIsoDate(guest.birthday),
          gender: guest.gender,
          document_type_id: Number(guest.document_type_id),
          document_number: guest.document_number.trim(),
        }));
        const response = await apiRequest("Создание заявки на бронирование", {
          bodyType: "form",
          body: {
            arr_date: this.form.arr_date,
            dep_date: this.form.dep_date,
            room_category_id: Number(this.form.room_category_id),
            email: this.form.email,
            phone: this.form.phone,
            city: this.form.city,
            guests,
          },
        });
        const result = response.data || response;
        this.bookingCode =
          result.token || result.booking_code || result.code || result.id || "";
        if (this.bookingCode)
          localStorage.setItem("last_booking_code", this.bookingCode);
        if (!this.bookingCode)
          this.error =
            result.message ||
            "Заявка отправлена, но код не найден в ответе сервера.";
      } catch (error) {
        this.error = error.message;
      } finally {
        this.submitting = false;
      }
    },
  },
};
</script>
