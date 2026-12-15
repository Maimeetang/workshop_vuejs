<template>
  <v-card rounded="xl" class="text-center pa-6 mb-4 intro" flat>
    <v-avatar size="132" color="white" class="mb-4">
      <v-img v-if="avatar" :src="avatar" :alt="fullName" />
      <v-icon v-else size="80" color="#27285C">mdi-account</v-icon>
    </v-avatar>
    <h1>{{ fullName }}</h1>
    <p class="text-h6 mb-3">ชื่อเล่น: {{ nickname }}</p>
    <!-- <p class="text-body-2">{{ bio }}</p> -->
  </v-card>
</template>

<script>
import avatar from "@/assets/bank.png";

export default {
  data: () => ({
    fullName: "สิรวิชญ์ กองคำ",
    nickname: "แบงค์",
    avatar: avatar,
  }),
};
</script>
