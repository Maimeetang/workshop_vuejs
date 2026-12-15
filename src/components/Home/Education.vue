<template>
  <v-card rounded="lg" class="mb-4" flat>
    <v-card-title>
      <v-icon left>mdi-school</v-icon>
      การศึกษา
    </v-card-title>
    <v-card-text>
      <div class="text-subtitle-1 font-weight-bold">
        {{ university }}
      </div>
      <div>{{ faculty }}</div>
      <div>{{ major }}</div>
      <div class="text--secondary mt-1">{{ year }}</div>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  data: () => ({
    university: "มหาวิทยาลัยเชียงใหม่",
    faculty: "คณะวิศวกรรมศาสตร์",
    major: "สาขาวิศวคอมพิวเตอร์",
    year: "จบปี 2569",
  }),
};
</script>
