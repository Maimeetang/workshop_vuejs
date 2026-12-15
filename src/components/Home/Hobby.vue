<template>
  <v-card rounded="lg" class="mb-4" flat>
    <v-card-title>
      <v-icon left>mdi-palette</v-icon>
      งานอดิเรก
    </v-card-title>
    <v-card-text>
      <v-chip
        v-for="hobby in datas"
        :key="hobby.text"
        color="indigo"
        dark
        class="mr-2 mb-2"
      >
        <v-icon left small>{{ hobby.icon }}</v-icon>
        {{ hobby.text }}
      </v-chip>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  data: () => ({
    datas: [
      { icon: "mdi-controller", text: "เล่นเกม" },
      { icon: "mdi-headphones", text: "ฟังเพลง" },
      { icon: "mdi-television-play", text: "ดูอนิเมะ" },
    ],
  }),
};
</script>
