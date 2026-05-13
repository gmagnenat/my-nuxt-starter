<script setup lang="ts">
const { t } = useI18n();
useSeoMeta({
  title: t("seo.title"),
  ogTitle: t("seo.title"),
  description: t("seo.description"),
  ogDescription: t("seo.description"),
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
