<template>
  <v-card rounded="lg" flat class="mb-4">
    <v-card-title>
      <v-icon left>mdi-compass</v-icon>
      เมนู
    </v-card-title>
    <v-list nav>
      <v-list-item
        v-for="link in datas"
        :key="link.to"
        :to="link.to"
        color="indigo"
      >
        <v-list-item-icon>
          <v-icon>{{ link.icon }}</v-icon>
        </v-list-item-icon>
        <v-list-item-content>
          <v-list-item-title>{{ link.title }}</v-list-item-title>
        </v-list-item-content>
        <v-icon>mdi-chevron-right</v-icon>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script>
export default {
  data: () => ({
    datas: [
      { title: "Grader", icon: "mdi-code-tags-check", to: "/grader" },
      { title: "Shop", icon: "mdi-storefront", to: "/shop" },
    ],
  }),
};
</script>
