<template>
  <v-dialog
    :value="value"
    :max-width="maxWidth"
    :persistent="loading"
    @input="$emit('input', $event)"
  >
    <v-card>
      <v-card-title>{{ title }}</v-card-title>
      <v-card-text>
        <slot>{{ message }}</slot>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text :disabled="loading" @click="cancel">
          {{ cancelText }}
        </v-btn>
        <v-btn :color="color" text :loading="loading" @click="$emit('confirm')">
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "ConfirmDialog",

  props: {
    value: { type: Boolean, default: false }, // v-model
    title: { type: String, default: "ยืนยันการทำรายการ" },
    message: { type: String, default: "" },
    confirmText: { type: String, default: "ยืนยัน" },
    cancelText: { type: String, default: "ยกเลิก" },
    color: { type: String, default: "primary" },
    loading: { type: Boolean, default: false },
    maxWidth: { type: [String, Number], default: 400 },
  },

  methods: {
    cancel() {
      this.$emit("input", false);
      this.$emit("cancel");
    },
  },
};
</script>
