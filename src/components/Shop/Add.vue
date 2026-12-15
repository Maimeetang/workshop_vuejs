<template>
  <v-container>
    <h2 class="my-5">เพิ่มสินค้า</h2>

    <v-form ref="form" @submit.prevent="save">
      <v-text-field
        v-model="name"
        label="ชื่อสินค้า"
        :rules="[(v) => !!v || 'กรุณากรอกชื่อสินค้า']"
      />
      <v-text-field
        v-model.number="price"
        label="ราคา (บาท)"
        type="number"
        min="0"
        :rules="[
          (v) => v !== '' || 'กรุณากรอกราคา',
          (v) => v >= 0 || 'ราคาต้องไม่ติดลบ',
        ]"
      />
      <v-text-field
        v-model.number="stock"
        label="จำนวนคงเหลือ"
        type="number"
        min="0"
        :rules="[
          (v) => v !== '' || 'กรุณากรอกจำนวน',
          (v) => Number.isInteger(v) || 'จำนวนต้องเป็นจำนวนเต็ม',
          (v) => v >= 0 || 'จำนวนต้องไม่ติดลบ',
        ]"
      />
      <v-textarea
        v-model="description"
        label="รายละเอียด (ไม่บังคับ)"
        rows="3"
      />
      <v-file-input
        v-model="imageFile"
        label="รูปสินค้า (ไม่บังคับ)"
        accept="image/*"
        prepend-icon="mdi-camera"
        clearable
      />

      <v-alert v-if="error" type="error">{{ error }}</v-alert>

      <v-btn type="submit" color="primary" :loading="saving">เพิ่มสินค้า</v-btn>
      <v-btn text to="/shop" class="mx-3">ยกเลิก</v-btn>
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
  name: "AddProduct",
  components: { SuccessDialog },

  data() {
    return {
      name: "",
      price: "",
      stock: "",
      description: "",
      imageFile: null,
      saving: false,
      error: "",
      successDialog: false,
      successMessage: "",
    };
  },

  methods: {
    async save() {
      if (this.saving || !this.$refs.form.validate()) return;
      this.error = "";
      this.saving = true;

      const formData = new FormData();
      formData.append("name", this.name);
      formData.append("price", this.price);
      formData.append("stock", this.stock);
      if (this.description) formData.append("description", this.description);
      if (this.imageFile) formData.append("image", this.imageFile);

      try {
        await this.axios.post(`${API_URL}/v1/products`, formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        this.showSuccess("เพิ่มสินค้าสำเร็จ");
      } catch (err) {
        console.error(err);

        if (err.response) {
          if (err.response.status === 401) {
            localStorage.removeItem("token");
            await this.$router.push("/shop/login");
            return;
          }
          this.error = err.response.data?.message || "เพิ่มสินค้าไม่สำเร็จ";
        } else {
          this.error = "ไม่สามารถเชื่อมต่อ server ได้";
        }
      } finally {
        this.saving = false;
      }
    },

    showSuccess(message) {
      this.successMessage = message;
      this.successDialog = true;
    },

    closeSuccess() {
      this.$router.push("/shop");
    },
  },
};
</script>
