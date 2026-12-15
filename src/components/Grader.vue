<template>
  <v-container>
    <h1 class="mt-5">Grader</h1>
    <v-form @submit.prevent="calculate">
      <v-text-field
        v-model="score"
        label="คะแนน (0 - 100)"
        :error-messages="error"
        @input="reset"
        class="mt-5"
      />
      <v-btn type="submit" color="primary" class="mt-5">แสดงเกรด</v-btn>
    </v-form>

    <v-alert v-if="grade" type="success" class="mt-4">
      เกรดที่ได้: {{ grade }}
    </v-alert>
  </v-container>
</template>

<script>
export default {
  name: "Grader",

  data() {
    return {
      score: "",
      grade: "",
      error: "",
    };
  },

  methods: {
    reset() {
      this.grade = "";
      this.error = "";
    },

    calculate() {
      this.reset();
      const text = this.score.trim();

      if (text === "") {
        this.error = "กรุณากรอกคะแนน";
        return;
      }
      if (!/^-?\d+(\.\d+)?$/.test(text)) {
        this.error = "กรุณากรอกเป็นตัวเลขเท่านั้น";
        return;
      }

      const value = Number(text);
      if (value < 0 || value > 100) {
        this.error = "คะแนนต้องอยู่ในช่วง 0 - 100";
        return;
      }

      if (value >= 80) this.grade = "A";
      else if (value >= 70) this.grade = "B";
      else if (value >= 60) this.grade = "C";
      else if (value >= 50) this.grade = "D";
      else this.grade = "F";
    },
  },
};
</script>
