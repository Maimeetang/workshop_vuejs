<template>
  <v-container>
    <v-row align="center">
      <v-col>
        <h2 class="my-5">สินค้า</h2>
      </v-col>
      <v-col cols="auto">
        <v-btn text to="/shop/add" class="mr-2">
          <v-icon left>mdi-plus</v-icon>
          เพิ่มสินค้า
        </v-btn>
        <v-btn text to="/shop/orders" class="mr-2">ประวัติ Order</v-btn>
        <v-btn color="primary" to="/shop/cart" class="mr-2">
          <v-icon left>mdi-cart</v-icon>
          รถเข็น ({{ cartCount }})
        </v-btn>
        <v-btn color="error" outlined @click="logoutDialog = true">
          <v-icon left>mdi-logout</v-icon>
          ออกจากระบบ
        </v-btn>
      </v-col>
    </v-row>

    <v-alert v-if="error" type="error">{{ error }}</v-alert>

    <v-progress-linear v-if="loading" indeterminate />

    <v-alert v-else-if="!error && products.length === 0" type="info">
      ยังไม่มีสินค้า
    </v-alert>

    <v-row>
      <v-col
        v-for="product in products"
        :key="product._id"
        cols="12"
        sm="6"
        md="4"
        class="d-flex"
      >
        <v-card class="d-flex flex-column flex-grow-1">
          <v-img
            :src="product.image ? imageUrl(product.image) : undefined"
            height="200"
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
          </v-card-text>
          <v-card-actions class="mt-auto">
            <v-spacer />
            <v-btn icon :to="`/shop/${product._id}/add-to-cart`">
              <v-icon>mdi-cart-plus</v-icon>
            </v-btn>
            <v-btn icon :to="`/shop/${product._id}/edit`">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <confirm-dialog
      v-model="logoutDialog"
      title="ยืนยันการออกจากระบบ"
      message="รายการในรถเข็นจะถูกลบ ต้องการออกจากระบบหรือไม่?"
      confirm-text="ออกจากระบบ"
      color="error"
      @loading="loading"
      @confirm="logout"
    />
  </v-container>
</template>

<script>
import { getCart } from "@/utils/Cart";
import ConfirmDialog from "../ConfirmDialog.vue";

const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";
const IMAGE_URL =
  process.env.VUE_APP_IMAGE_URL || "http://localhost:3000/images";

export default {
  name: "ProductList",
  components: { ConfirmDialog },

  data() {
    return {
      products: [],
      cartCount: 0,
      error: "",
      loading: false,
      logoutDialog: false,
    };
  },

  created() {
    this.cartCount = getCart().length;
    this.fetchProducts();
  },

  methods: {
    imageUrl(image) {
      return `${IMAGE_URL}/${encodeURIComponent(image)}`;
    },

    logout() {
      localStorage.clear();
      this.cartCount = 0;
      this.logoutDialog = false;
      this.$router.push("/shop/login");
    },

    async fetchProducts() {
      this.error = "";
      this.loading = true;

      try {
        const { data } = await this.axios.get(`${API_URL}/v1/products`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        this.products = data.data;
      } catch (err) {
        console.error(err);

        if (err.response) {
          if (err.response.status === 401) {
            localStorage.removeItem("token");
            await this.$router.push("/shop/login");
            return;
          }
          this.error = err.response.data?.message || "โหลดสินค้าไม่สำเร็จ";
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
