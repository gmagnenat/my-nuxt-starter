<script setup lang="ts">
const { t } = useI18n();
const { data } = await useFetch("/api/hello");
</script>

<template>
  <div>
    <p>{{ t("home.greeting", { name: data?.hello }) }}</p>
    <Welcome />
  </div>
</template>
