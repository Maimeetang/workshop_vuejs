<template>
  <v-container>
    <h2 class="my-5">แก้ไขสินค้า</h2>

    <v-progress-linear v-if="loadingProduct" indeterminate />

    <v-alert v-if="loadError" type="error">{{ loadError }}</v-alert>

    <v-form v-if="loaded" ref="form" @submit.prevent="save">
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
        :rules="[(v) => v !== '' || 'กรุณากรอกราคา']"
      />
      <v-text-field
        v-model.number="stock"
        label="จำนวนคงเหลือ"
        type="number"
        min="0"
        :rules="[(v) => v !== '' || 'กรุณากรอกจำนวน']"
      />
      <v-textarea v-model="description" label="รายละเอียด" rows="3" />

      <v-img
        v-if="image"
        :src="imageUrl(image)"
        max-width="300"
        height="200"
        class="mb-2"
      />
      <v-file-input
        v-model="imageFile"
        label="เปลี่ยนรูป (ไม่เลือกคือใช้รูปเดิม)"
        accept="image/*"
        prepend-icon="mdi-camera"
        clearable
      />

      <v-alert v-if="error" type="error">{{ error }}</v-alert>

      <v-btn type="submit" color="primary" :loading="saving">บันทึก</v-btn>
      <v-btn text to="/shop" class="mx-3">ยกเลิก</v-btn>
      <v-btn
        color="error"
        text
        :loading="deleting"
        @click="deleteDialog = true"
      >
        <v-icon left>mdi-delete</v-icon>
        ลบสินค้า
      </v-btn>
    </v-form>

    <confirm-dialog
      v-model="deleteDialog"
      title="ยืนยันการลบสินค้า"
      message="ต้องการลบสินค้าชิ้นนี้ใช่หรือไม่?"
      confirm-text="ลบสินค้า"
      color="error"
      :loading="deleting"
      @confirm="remove"
    />

    <success-dialog
      v-model="successDialog"
      :message="successMessage"
      @close="closeSuccess"
    />
  </v-container>
</template>

<script>
import SuccessDialog from "../SuccessDialog.vue";
import ConfirmDialog from "../ConfirmDialog.vue";

const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";
const IMAGE_URL =
  process.env.VUE_APP_IMAGE_URL || "http://localhost:3000/images";

export default {
  name: "EditProduct",
  components: { SuccessDialog, ConfirmDialog },

  data() {
    return {
      name: "",
      price: "",
      stock: "",
      description: "",
      image: "", // ชื่อไฟล์รูปปัจจุบัน
      imageFile: null, // ไฟล์รูปใหม่ที่เลือก
      loaded: false,
      loadingProduct: false,
      loadError: "",
      saving: false,
      error: "",
      deleting: false,
      deleteDialog: false,
      successDialog: false,
      successMessage: "",
    };
  },

  created() {
    this.fetchProduct();
  },

  methods: {
    authHeaders() {
      return { Authorization: `Bearer ${localStorage.getItem("token")}` };
    },

    imageUrl(image) {
      return `${IMAGE_URL}/${encodeURIComponent(image)}`;
    },

    async handleUnauthorized(err) {
      if (err.response && err.response.status === 401) {
        localStorage.removeItem("token");
        await this.$router.push("/shop/login");
        return true;
      }
      return false;
    },

    async fetchProduct() {
      this.loadError = "";
      this.loadingProduct = true;

      try {
        const { data } = await this.axios.get(
          `${API_URL}/v1/products/${this.$route.params.id}`,
          { headers: this.authHeaders() },
        );

        const p = data.data;
        this.name = p.name;
        this.price = p.price;
        this.stock = p.stock;
        this.description = p.description || "";
        this.image = p.image || "";
        this.loaded = true;
      } catch (err) {
        console.error(err);
        if (await this.handleUnauthorized(err)) return;

        this.loadError = err.response
          ? err.response.data?.message || "โหลดสินค้าไม่สำเร็จ"
          : "ไม่สามารถเชื่อมต่อ server ได้";
      } finally {
        this.loadingProduct = false;
      }
    },

    async save() {
      if (this.saving || !this.$refs.form.validate()) return;
      this.error = "";
      this.saving = true;

      const formData = new FormData();
      formData.append("name", this.name);
      formData.append("price", this.price);
      formData.append("stock", this.stock);
      formData.append("description", this.description);
      if (this.imageFile) formData.append("image", this.imageFile);

      try {
        await this.axios.put(
          `${API_URL}/v1/products/${this.$route.params.id}`,
          formData,
          { headers: this.authHeaders() },
        );

        this.showSuccess("แก้ไขสินค้าสำเร็จ");
      } catch (err) {
        console.error(err);
        if (await this.handleUnauthorized(err)) return;

        this.error = err.response
          ? err.response.data?.message || "แก้ไขสินค้าไม่สำเร็จ"
          : "ไม่สามารถเชื่อมต่อ server ได้";
      } finally {
        this.saving = false;
      }
    },

    async remove() {
      if (this.deleting) {
        return;
      }
      this.error = "";
      this.deleting = true;

      try {
        await this.axios.delete(
          `${API_URL}/v1/products/${this.$route.params.id}`,
          { headers: this.authHeaders() },
        );

        this.showSuccess("ลบสินค้าสำเร็จ");
      } catch (err) {
        console.error(err);
        if (await this.handleUnauthorized(err)) return;

        this.error = err.response
          ? err.response.data?.message || "ลบสินค้าไม่สำเร็จ"
          : "ไม่สามารถเชื่อมต่อ server ได้";
      } finally {
        this.deleting = false;
        this.deleteDialog = false;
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
