<script setup>
import ProfileComponent from "./Home/Profile.vue";
import EducationComponent from "./Home/Education.vue";
import HobbyComponent from "./Home/Hobby.vue";
import MenuComponent from "./Home/Menu.vue";
import FavouriteComponent from "./Home/Favourite.vue";
import GameComponent from "./Home/Game.vue";
import MusicComponent from "./Home/Music.vue";
import AnimeComponent from "./Home/Anime.vue";
</script>

<template>
  <div class="profile-page">
    <v-container class="py-8" style="max-width: 1180px">
      <v-row>
        <v-col cols="12" md="4">
          <ProfileComponent />
          <EducationComponent />
          <HobbyComponent />
          <MenuComponent />
        </v-col>

        <v-col cols="12" md="8">
          <FavouriteComponent />
          <h2 class="mt-5">เกมที่ชอบ</h2>
          <GameComponent />
          <h2 class="mt-5">เพลงและอัลบั้มที่ชอบ</h2>
          <MusicComponent />
          <h2 class="mt-5">อนิเมะที่ชอบ</h2>
          <AnimeComponent />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai+Looped:wght@400;600&family=Mitr:wght@400;500&display=swap");

.profile-page {
  min-height: 100vh;
  background: #eef0fa;
  color: #1f2044;
  font-family: "IBM Plex Sans Thai Looped", sans-serif;
}
</style>
