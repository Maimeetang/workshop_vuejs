<template>
  <v-container>
    <v-row align="center" class="my-5">
      <v-col>
        <h2>ประวัติ Order</h2>
      </v-col>
      <v-col cols="auto">
        <v-btn text to="/shop">
          <v-icon left>mdi-arrow-left</v-icon>
          กลับไปหน้าสินค้า
        </v-btn>
      </v-col>
    </v-row>

    <v-alert v-if="error" type="error">{{ error }}</v-alert>

    <v-data-table
      :headers="headers"
      :items="orders"
      :loading="loading"
      item-key="_id"
      no-data-text="ยังไม่มี order"
      loading-text="กำลังโหลด..."
    >
      <template v-slot:[`item.productName`]="{ item }">
        {{ item.productId ? item.productId.name : "(สินค้าถูกลบแล้ว)" }}
      </template>
      <template v-slot:[`item.createdAt`]="{ item }">
        {{ formatDate(item.createdAt) }}
      </template>
    </v-data-table>

    <div v-if="orders.length" class="mt-4">
      รวมทั้งหมด {{ orders.length }} order, {{ grandTotal }} บาท
    </div>
  </v-container>
</template>

<script>
const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";

export default {
  name: "OrderList",

  data() {
    return {
      orders: [],
      error: "",
      loading: false,
      headers: [
        { text: "สินค้า", value: "productName", sortable: false },
        { text: "จำนวน", value: "quantity" },
        { text: "ราคารวม (บาท)", value: "totalPrice" },
        { text: "วันที่สั่ง", value: "createdAt" },
      ],
    };
  },

  computed: {
    grandTotal() {
      return this.orders.reduce((sum, o) => sum + o.totalPrice, 0);
    },
  },

  created() {
    this.fetchOrders();
  },

  methods: {
    formatDate(value) {
      return new Date(value).toLocaleString("th-TH");
    },

    async fetchOrders() {
      this.error = "";
      this.loading = true;

      try {
        const { data } = await this.axios.get(`${API_URL}/v1/orders`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        this.orders = data.data;
      } catch (err) {
        console.error(err);

        if (err.response) {
          if (err.response.status === 401) {
            localStorage.removeItem("token");
            await this.$router.push("/shop/login");
            return;
          }
          this.error = err.response.data?.message || "โหลด order ไม่สำเร็จ";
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
