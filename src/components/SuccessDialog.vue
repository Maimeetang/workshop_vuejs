<template>
  <v-dialog
    :value="value"
    :max-width="maxWidth"
    persistent
    @input="$emit('input', $event)"
  >
    <v-card>
      <v-card-title>{{ title }}</v-card-title>
      <v-card-text>{{ message }}</v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn color="primary" text @click="close">{{ buttonText }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "SuccessDialog",

  props: {
    value: { type: Boolean, default: false }, // v-model
    title: { type: String, default: "สำเร็จ" },
    message: { type: String, default: "" },
    buttonText: { type: String, default: "ตกลง" },
    maxWidth: { type: [String, Number], default: 400 },
  },

  methods: {
    close() {
      this.$emit("input", false);
      this.$emit("close");
    },
  },
};
</script>
