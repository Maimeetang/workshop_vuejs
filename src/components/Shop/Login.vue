<template>
  <v-container>
    <h1 class="my-5">Login</h1>
    <v-form ref="form" @submit.prevent="login">
      <v-text-field
        v-model="username"
        label="Username"
        :rules="[(v) => !!v || 'กรุณากรอก username']"
      />
      <v-text-field
        v-model="password"
        label="Password"
        :type="show ? 'text' : 'password'"
        :append-icon="show ? 'mdi-eye' : 'mdi-eye-off'"
        @click:append="show = !show"
        :rules="[(v) => !!v || 'กรุณากรอก password']"
      />
      <v-alert v-if="error" type="error">{{ error }}</v-alert>
      <v-btn class="mt-5" type="submit" color="primary" :loading="loading"
        >Login</v-btn
      >
      <v-btn class="mt-5" text to="/shop/register"
        >ยังไม่มีบัญชี? สมัครสมาชิก</v-btn
      >
    </v-form>
  </v-container>
</template>

<script>
const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";

export default {
  name: "Login",

  data() {
    return {
      username: "",
      password: "",
      error: "",
      loading: false,
      show: false,
    };
  },

  methods: {
    async login() {
      if (this.loading || !this.$refs.form.validate()) return;
      this.error = "";
      this.loading = true;

      try {
        const { data } = await this.axios.post(`${API_URL}/v1/auth/login`, {
          username: this.username,
          password: this.password,
        });

        localStorage.setItem("token", data.data.token);
        await this.$router.push("/shop");
      } catch (err) {
        console.error(err);

        if (err.response) {
          this.error = err.response.data?.message || "เข้าสู่ระบบไม่สำเร็จ";
        } else {
          this.error = "ไม่สามารถเชื่อมต่อ server ได้";
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
