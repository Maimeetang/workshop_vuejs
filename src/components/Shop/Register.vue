<template>
  <v-container>
    <h1 class="my-5">Register</h1>
    <v-form ref="form" @submit.prevent="register">
      <v-text-field
        v-model="username"
        label="Username"
        :rules="[(v) => !!v || 'กรุณากรอก username']"
      />
      <v-text-field
        v-model="password"
        label="Password"
        :type="show ? 'text' : 'password'"
        :rules="[(v) => !!v || 'กรุณากรอก password']"
        :append-icon="show ? 'mdi-eye' : 'mdi-eye-off'"
        @click:append="show = !show"
      />
      <v-text-field
        v-model="confirmPassword"
        label="ยืนยัน Password"
        :type="showConfirm ? 'text' : 'password'"
        :rules="confirmRules"
        :append-icon="showConfirm ? 'mdi-eye' : 'mdi-eye-off'"
        @click:append="showConfirm = !showConfirm"
      />
      <v-alert v-if="error" type="error">{{ error }}</v-alert>
      <v-btn class="mt-5" type="submit" color="primary" :loading="loading"
        >Register</v-btn
      >
      <v-btn class="mt-5" text to="/shop/login"
        >มีบัญชีอยู่แล้ว? เข้าสู่ระบบ</v-btn
      >
    </v-form>

    <success-dialog
      v-model="successDialog"
      :message="successMessage"
      @close="closeSuccess"
    />
  </v-container>
</template>

<script>
import SuccessDialog from "../SuccessDialog.vue";

const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";

export default {
  name: "Register",
  comments: { SuccessDialog },

  data() {
    return {
      username: "",
      password: "",
      confirmPassword: "",
      error: "",
      loading: false,
      show: false,
      showConfirm: false,
      successDialog: false,
      successMessage: "",
    };
  },

  computed: {
    confirmRules() {
      return [
        (v) => !!v || "กรุณายืนยัน password",
        (v) => v === this.password || "password ไม่ตรงกัน",
      ];
    },
  },

  methods: {
    async register() {
      if (this.loading || !this.$refs.form.validate()) return;
      this.error = "";
      this.loading = true;

      try {
        await this.axios.post(`${API_URL}/v1/auth/register`, {
          username: this.username,
          password: this.password,
        });

        this.showSuccess("Register สำเร็จ");
      } catch (err) {
        console.error(err);

        if (err.response) {
          this.error = err.response.data?.message || "สมัครสมาชิกไม่สำเร็จ";
        } else {
          this.error = "ไม่สามารถเชื่อมต่อ server ได้";
        }
      } finally {
        this.loading = false;
      }
    },

    showSuccess(message) {
      this.successMessage = message;
      this.successDialog = true;
    },

    closeSuccess() {
      this.$router.push("/shop/login");
    },
  },
};
</script>
