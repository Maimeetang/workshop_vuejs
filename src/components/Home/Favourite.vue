<template>
  <v-row>
    <v-col v-for="group in groups" :key="group.title" cols="12" sm="6">
      <v-card rounded="lg" flat height="100%">
        <v-card-title>
          <v-icon left :color="group.color">{{ group.icon }}</v-icon>
          {{ group.title }}
        </v-card-title>
        <v-card-text class="d-flex flex-wrap chips">
          <v-chip
            v-for="item in group.items"
            :key="item"
            :color="group.color"
            outlined
            class="mr-2 mb-2"
          >
            {{ item }}
          </v-chip>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
const likes = ["แมว", "ศิลปะ", "คอมพิวเตอร์"];
const dislikes = ["รถติด", "เสียงดัง", "อากาศร้อนจัด"];

export default {
  data() {
    return {
      likes,
      dislikes,
    };
  },
  computed: {
    groups() {
      return [
        {
          title: "สิ่งที่ชอบ",
          icon: "mdi-heart",
          color: "pink darken-1",
          items: this.likes,
        },
        {
          title: "สิ่งที่ไม่ชอบ",
          icon: "mdi-thumb-down",
          color: "blue-grey darken-1",
          items: this.dislikes,
        },
      ];
    },
  },
};
</script>
