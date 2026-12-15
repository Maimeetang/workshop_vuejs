<template>
  <v-row>
    <v-col v-for="a in animes" :key="a.title" cols="12" sm="4">
      <v-card rounded="lg" flat height="100%" class="d-flex flex-column">
        <v-img
          v-if="a.image"
          :src="a.image"
          :alt="a.title"
          class="flex-grow-0"
          height="350"
        />
        <v-sheet
          v-else
          :color="a.color"
          height="220"
          class="d-flex align-center justify-center flex-shrink-0"
        >
          <v-icon size="56">mdi-movie-open-play</v-icon>
        </v-sheet>
        <v-card-title class="heading text-wrap">{{ a.title }}</v-card-title>
        <v-card-subtitle>{{ a.genre }}</v-card-subtitle>
        <v-spacer />
        <v-card-actions>
          <v-btn
            :href="a.url"
            target="_blank"
            rel="noopener"
            color="indigo"
            class="white--text"
            block
          >
            <v-icon left>mdi-open-in-new</v-icon>
            MyAnimeList
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
export default {
  data: () => ({
    animes: [
      {
        title: "Hibike Euphonium",
        genre: "Drama",
        color: "#5B7DB1",
        image: "https://cdn.myanimelist.net/images/anime/1517/142072l.jpg",
        url: "https://myanimelist.net/anime/27989",
      },
      {
        title: "Koe no Katachi",
        genre: "Drama",
        color: "#3F7D68",
        image: "https://cdn.myanimelist.net/images/anime/1122/96435l.jpg",
        url: "https://myanimelist.net/anime/28851",
      },
      {
        title: "Clannad",
        genre: "Drama",
        color: "#3F7D68",
        image: "https://cdn.myanimelist.net/images/anime/1804/95033l.jpg",
        url: "https://myanimelist.net/anime/2167",
      },
    ],
  }),
};
</script>
