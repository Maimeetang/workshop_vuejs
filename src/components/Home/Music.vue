<template>
  <v-row>
    <v-col v-for="m in albums" :key="m.title" cols="12" sm="4">
      <v-card rounded="lg" flat height="100%" class="d-flex flex-column music">
        <div class="sleeve-wrap">
          <div class="disc" :style="{ '--label': m.color }" />
          <div class="sleeve" :style="{ background: m.color }">
            <v-img v-if="m.cover" :src="m.cover" :alt="m.title" height="100%" />
            <v-icon v-else size="48" color="white">mdi-music</v-icon>
          </div>
        </div>
        <v-card-title>{{ m.title }}</v-card-title>
        <v-card-subtitle>{{ m.artist }} ({{ m.type }})</v-card-subtitle>
        <v-spacer />
        <v-card-actions class="d-flex mx-3 mb-3">
          <v-btn
            target="_blank"
            rel="noopener"
            color="red"
            :href="m.youtubeLink"
          >
            <v-icon left>mdi-youtube</v-icon>
          </v-btn>
          <v-btn
            target="_blank"
            rel="noopener"
            color="green"
            :href="m.spotifyLink"
          >
            <v-icon left>mdi-spotify</v-icon>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
export default {
  data: () => ({
    albums: [
      {
        title: "Piece of Cipher +",
        artist: "ELECTROCUTICA",
        type: "อัลบั้ม",
        color: "#C2457A",
        cover:
          "//cdn.sonemic.net/i/300/w/eebdeb63725561eec775ac7a590df896/6017545",
        youtubeLink:
          "https://music.youtube.com/playlist?list=OLAK5uy_lBkSksgLfbK400KnL3ylvRpbDGwiwPw-w",
        spotifyLink: "https://open.spotify.com/album/7v099954cksxxPYibDvfji",
      },
      {
        title: "加爾基 精液 栗ノ花",
        artist: "Sheena Ringo",
        type: "อัลบั้ม",
        color: "#6B5CA5",
        cover:
          "//cdn.sonemic.net/i/300/w/d8674843f4e1ef6f5a8ec22bf48b31c0/9625192",
        youtubeLink:
          "https://music.youtube.com/playlist?list=OLAK5uy_lE0KhC90csO8QfQE5UwnyOtUCX_CLm2xE",
        spotifyLink: "https://open.spotify.com/album/2i4fy6a51XTaZOYA8rIdRK",
      },
      {
        title: "Stellar Stellar",
        artist: "Hoshimachi Suisei",
        type: "เพลง",
        color: "#6B5CA5",
        cover:
          "//cdn.sonemic.net/i/300/w/12129ba76fb9aec2f996c0373739f9ed/9357345",
        youtubeLink: "https://music.youtube.com/watch?v=eq4aExkkuTs",
        spotifyLink: "https://open.spotify.com/track/6OC9BOO9qGXQARZGWb8rqy",
      },
    ],
  }),
};
</script>

<style>
.chips {
  gap: 8px;
}
.section-title {
  font-size: 1.5rem;
  margin: 32px 0 12px;
}
.intro {
  background: #27285c;
  color: #fff;
}

.sleeve-wrap {
  position: relative;
  width: 78%;
  max-width: 220px;
  margin: 20px auto 4px 8%;
}
.sleeve {
  position: relative;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  overflow: hidden;
}
.disc {
  position: absolute;
  inset: 4%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #fff 0 4%,
    var(--label) 5% 30%,
    #17171f 31%
  );
  transform: translateX(14%);
  transition: transform 0.35s ease;
}
.music:hover .disc,
.music:focus-within .disc {
  transform: translateX(26%) rotate(60deg);
}

@media (prefers-reduced-motion: reduce) {
  .disc {
    transition: none;
  }
}
</style>
