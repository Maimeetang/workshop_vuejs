<template>
  <v-row>
    <v-col v-for="g in games" :key="g.title" cols="12" sm="4">
      <v-card rounded="lg" flat height="100%" class="d-flex flex-column">
        <v-img
          v-if="g.image"
          :src="g.image"
          :alt="g.title"
          height="140"
          class="flex-grow-0"
        />
        <v-sheet
          v-else
          :color="g.color"
          height="140"
          class="d-flex align-center justify-center flex-shrink-0"
        >
          <v-icon size="56" color="white">mdi-gamepad-variant</v-icon>
        </v-sheet>
        <v-card-title>{{ g.title }}</v-card-title>
        <v-card-subtitle>{{ g.genre }} ({{ g.platform }})</v-card-subtitle>
        <v-spacer />
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
import eldenringImg from "@/assets/eldenring.png";
import peakImg from "@/assets/peak.png";
import untilthenImg from "@/assets/untilthen.png";

export default {
  data: () => ({
    games: [
      {
        title: "ELDEN RING",
        genre: "Soulslike",
        platform: "PC",
        color: "#4E8A4A",
        image: eldenringImg,
      },
      {
        title: "PEAK",
        genre: "Climbing & Platforming",
        platform: "PC",
        color: "#8A6240",
        image: peakImg,
      },
      {
        title: "Until Then",
        genre: "Visual Novel",
        platform: "PC",
        color: "#8A6240",
        image: untilthenImg,
      },
    ],
  }),
};
</script>
