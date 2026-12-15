<template>
  <div class="container d-flex justify-content-center">
    <form
      class="bg-dark rounded-3 p-5 position-absolute top-50 start-50 translate-middle"
      style="--bs-bg-opacity: 0.7"
      @submit.prevent="goToBooking"
    >
      <h3 class="text-white">Бронирование номера</h3>
      <div class="row">
        <div class="col-4">
          <!-- Заезд -->
          <div class="form-outline mb-4">
            <label class="form-label text-white-50">Дата заезда*</label>
            <input v-model="arrDate" type="date" class="form-control" required />
          </div>
        </div>
        <div class="col-4">
          <!-- Выезд -->
          <div class="form-outline mb-4">
            <label class="form-label text-white-50">Дата выезда*</label>
            <input v-model="depDate" type="date" class="form-control" required />
          </div>
        </div>
        <div class="col-4">
          <div class="form-outline mb-4">
            <label class="form-label text-white-50"
              >Количество гостей*</label
            >
            <select v-model="guests" class="form-select" aria-label="Количество гостей">
              <option disabled value="">Количество</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
        </div>
      </div>
      <div class="d-flex justify-content-end">
        <RouterLink
          :to="{
            path: '/add-booking',
            query: { arr_date: arrDate, dep_date: depDate, guests },
          }"
          class="btn btn-success btn-block"
          >Бронировать</RouterLink
        >
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "HomeView",
  data() {
    return {
      arrDate: "",
      depDate: "",
      guests: "",
    };
  },
  methods: {
    goToBooking() {
      this.$router.push({
        path: "/add-booking",
        query: {
          arr_date: this.arrDate,
          dep_date: this.depDate,
          guests: this.guests,
        },
      });
    },
  },
};
</script>
