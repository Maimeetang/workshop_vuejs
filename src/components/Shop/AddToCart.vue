<template>
  <v-container>
    <h2 class="my-5">เพิ่มลงรถเข็น</h2>
    <v-progress-linear v-if="loadingProduct" indeterminate />
    <v-alert v-if="loadError" type="error">{{ loadError }}</v-alert>
    <v-row v-if="product">
      <v-col cols="12" md="5">
        <v-card>
          <v-img
            :src="product.image ? imageUrl(product.image) : undefined"
            height="300"
            class="grey lighten-3"
          >
            <v-row
              v-if="!product.image"
              class="fill-height"
              align="center"
              justify="center"
              no-gutters
            >
              <v-icon large>mdi-image-off</v-icon>
            </v-row>
          </v-img>
          <v-card-title>{{ product.name }}</v-card-title>
          <v-card-subtitle v-if="product.description">
            {{ product.description }}
          </v-card-subtitle>
          <v-card-text>
            <div>ราคา: {{ product.price }} บาท</div>
            <div>คงเหลือ: {{ product.stock }}</div>
            <div v-if="inCart > 0">อยู่ในรถเข็นแล้ว: {{ inCart }}</div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="7">
        <v-alert v-if="product.stock < 1" type="warning">สินค้าหมด</v-alert>

        <v-alert v-else-if="maxQuantity < 1" type="info">
          ใส่ในรถเข็นครบตามจำนวนคงเหลือแล้ว
          <v-btn text to="/shop/cart">ไปที่รถเข็น</v-btn>
        </v-alert>

        <v-form v-else ref="form" @submit.prevent="addToCart">
          <v-text-field
            v-model.number="quantity"
            label="จำนวน"
            type="number"
            min="1"
            :max="maxQuantity"
            :rules="quantityRules"
          />
          <div class="mb-4">ราคารวม: {{ totalPrice }} บาท</div>

          <v-btn type="submit" color="primary">เพิ่มลงรถเข็น</v-btn>
          <v-btn text to="/shop" class="mx-3">ยกเลิก</v-btn>
        </v-form>

        <success-dialog
          v-model="successDialog"
          :message="successMessage"
          @close="closeSuccess"
        />
      </v-col>
    </v-row>

    <v-btn v-if="!product && !loadingProduct" text to="/shop">กลับ</v-btn>
  </v-container>
</template>

<script>
import { addItem, getQuantity } from "@/utils/Cart";
import SuccessDialog from "../SuccessDialog.vue";

const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";
const IMAGE_URL =
  process.env.VUE_APP_IMAGE_URL || "http://localhost:3000/images";

export default {
  name: "AddToCart",
  components: { SuccessDialog },

  data() {
    return {
      product: null,
      quantity: 1,
      inCart: 0,
      loadError: "",
      loadingProduct: false,
      successDialog: false,
      successMessage: "",
    };
  },

  computed: {
    maxQuantity() {
      return this.product ? this.product.stock - this.inCart : 0;
    },

    totalPrice() {
      const q = Number.isInteger(this.quantity) ? this.quantity : 0;
      return this.product ? this.product.price * q : 0;
    },

    quantityRules() {
      const max = this.maxQuantity;
      return [
        (v) => !!v || "กรุณากรอกจำนวน",
        (v) => Number.isInteger(v) || "จำนวนต้องเป็นจำนวนเต็ม",
        (v) => v >= 1 || "จำนวนต้องมากกว่า 0",
        (v) => v <= max || `เพิ่มได้อีกไม่เกิน ${max} ชิ้น`,
      ];
    },
  },

  created() {
    this.inCart = getQuantity(this.$route.params.id);
    this.fetchProduct();
  },

  methods: {
    imageUrl(image) {
      return `${IMAGE_URL}/${encodeURIComponent(image)}`;
    },

    async fetchProduct() {
      this.loadError = "";
      this.loadingProduct = true;

      try {
        const { data } = await this.axios.get(
          `${API_URL}/v1/products/${this.$route.params.id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        this.product = data.data;
      } catch (err) {
        console.error(err);

        if (err.response && err.response.status === 401) {
          localStorage.removeItem("token");
          await this.$router.push("/shop/login");
          return;
        }

        this.loadError = err.response
          ? err.response.data?.message || "โหลดสินค้าไม่สำเร็จ"
          : "ไม่สามารถเชื่อมต่อ server ได้";
      } finally {
        this.loadingProduct = false;
      }
    },

    async addToCart() {
      if (!this.$refs.form.validate()) return;
      addItem(this.product, this.quantity);
      this.showSuccess("เพิ่มลงรถเข็นแล้ว");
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
