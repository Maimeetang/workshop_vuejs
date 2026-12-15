<template>
  <v-container>
    <v-row align="center" class="my-5">
      <v-col>
        <h2>รถเข็น</h2>
      </v-col>
      <v-col cols="auto">
        <v-btn text to="/shop">
          <v-icon left>mdi-arrow-left</v-icon>
          เลือกสินค้าเพิ่ม
        </v-btn>
      </v-col>
    </v-row>

    <v-alert v-if="errors.length" type="error">
      <div v-for="(msg, i) in errors" :key="i">{{ msg }}</div>
    </v-alert>

    <v-progress-linear v-if="loading" indeterminate />

    <v-data-table
      :headers="headers"
      :items="items"
      item-key="productId"
      hide-default-footer
      disable-pagination
      no-data-text="รถเข็นว่าง"
    >
      <template v-slot:[`item.name`]="{ item }">
        {{ item.name }}
        <v-chip v-if="!item.available" small color="error" class="mx-3">
          {{ item.stock < 1 && item.found ? "สินค้าหมด" : "ไม่พบสินค้า" }}
        </v-chip>
      </template>

      <template v-slot:[`item.quantity`]="{ item }">
        <v-btn
          icon
          small
          :disabled="!item.available || item.quantity <= 1 || confirming"
          @click="changeQuantity(item, -1)"
        >
          <v-icon>mdi-minus</v-icon>
        </v-btn>
        {{ item.quantity }}
        <v-btn
          icon
          small
          :disabled="
            !item.available || item.quantity >= item.stock || confirming
          "
          @click="changeQuantity(item, 1)"
        >
          <v-icon>mdi-plus</v-icon>
        </v-btn>
      </template>

      <template v-slot:[`item.subtotal`]="{ item }">
        {{ item.price * item.quantity }}
      </template>

      <template v-slot:[`item.actions`]="{ item }">
        <v-btn icon :disabled="confirming" @click="removeItem(item)">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
    </v-data-table>

    <v-row v-if="items.length" align="center" class="mt-4">
      <v-col>รวมทั้งหมด {{ total }} บาท</v-col>
      <v-col cols="auto">
        <v-btn
          color="primary"
          :loading="confirming"
          :disabled="availableItems.length === 0"
          @click="confirmOrder"
        >
          ยืนยัน order
        </v-btn>
      </v-col>
    </v-row>

    <success-dialog
      v-model="successDialog"
      :message="successMessage"
      @close="closeSuccess"
    />
  </v-container>
</template>

<script>
import { getCart, saveCart } from "@/utils/Cart";
import SuccessDialog from "../SuccessDialog.vue";

const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";

export default {
  name: "Cart",
  components: { SuccessDialog },

  data() {
    return {
      items: [],
      errors: [],
      loading: false,
      confirming: false,
      headers: [
        { text: "สินค้า", value: "name", sortable: false },
        { text: "ราคา/ชิ้น", value: "price", sortable: false },
        { text: "จำนวน", value: "quantity", sortable: false },
        { text: "รวม (บาท)", value: "subtotal", sortable: false },
        { text: "", value: "actions", sortable: false },
      ],
      successDialog: false,
      successMessage: "",
    };
  },

  computed: {
    availableItems() {
      return this.items.filter((i) => i.available);
    },

    total() {
      return this.availableItems.reduce((s, i) => s + i.price * i.quantity, 0);
    },
  },

  created() {
    this.items = getCart().map((i) => ({ ...i, available: true, found: true }));
    this.refreshItems();
  },

  methods: {
    authHeaders() {
      return { Authorization: `Bearer ${localStorage.getItem("token")}` };
    },

    persist() {
      saveCart(this.items);
    },

    async handleUnauthorized(err) {
      if (err.response && err.response.status === 401) {
        localStorage.removeItem("token");
        await this.$router.push("/shop/login");
        return true;
      }
      return false;
    },

    async refreshItems() {
      if (this.items.length === 0) return;
      this.loading = true;

      try {
        const { data } = await this.axios.get(`${API_URL}/v1/products`, {
          headers: this.authHeaders(),
        });
        const map = new Map(data.data.map((p) => [p._id, p]));

        this.items = this.items.map((item) => {
          const p = map.get(item.productId);
          if (!p) return { ...item, found: false, available: false };

          const stock = p.stock;
          return {
            ...item,
            name: p.name,
            price: p.price,
            image: p.image,
            stock,
            quantity: Math.max(1, Math.min(item.quantity, stock)),
            found: true,
            available: stock >= 1,
          };
        });
        this.persist();
      } catch (err) {
        console.error(err);
        if (await this.handleUnauthorized(err)) return;

        // โหลดข้อมูลล่าสุดไม่ได้ ก็ยังใช้ข้อมูลที่เก็บไว้ได้ แต่แจ้งให้ทราบ
        this.errors = [
          err.response
            ? err.response.data?.message || "อัปเดตข้อมูลสินค้าไม่สำเร็จ"
            : "ไม่สามารถเชื่อมต่อ server ได้",
        ];
      } finally {
        this.loading = false;
      }
    },

    changeQuantity(item, delta) {
      const next = item.quantity + delta;
      if (next < 1 || next > item.stock) return;
      item.quantity = next;
      this.persist();
    },

    removeItem(item) {
      this.items = this.items.filter((i) => i.productId !== item.productId);
      this.persist();
    },

    async confirmOrder() {
      if (this.confirming) return;
      this.errors = [];
      this.confirming = true;

      const failed = [];

      try {
        for (const item of this.availableItems.slice()) {
          try {
            await this.axios.post(
              `${API_URL}/v1/products/${item.productId}/orders`,
              { quantity: item.quantity },
              { headers: this.authHeaders() },
            );

            this.items = this.items.filter(
              (i) => i.productId !== item.productId,
            );
            this.persist();
          } catch (err) {
            console.error(err);
            if (await this.handleUnauthorized(err)) return;

            const reason = err.response
              ? err.response.data?.message || "สั่งไม่สำเร็จ"
              : "ไม่สามารถเชื่อมต่อ server ได้";
            failed.push(`${item.name}: ${reason}`);
          }
        }
      } finally {
        this.confirming = false;
      }

      if (failed.length > 0) {
        this.errors = failed;
        await this.refreshItems();
        this.errors = failed;
        return;
      }

      this.showSuccess("ยืนยัน order สำเร็จ");
    },

    showSuccess(message) {
      this.successMessage = message;
      this.successDialog = true;
    },

    closeSuccess() {
      this.$router.push("/shop/orders");
    },
  },
};
</script>
