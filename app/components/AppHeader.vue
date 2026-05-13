<script lang="ts" setup>
const { t } = useI18n();
</script>

<template>
  <header class="border-b border-gray-200 dark:border-gray-800">
    <nav class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
      <NuxtLink to="/" class="text-lg font-semibold">
        {{ t("header.title") }}
      </NuxtLink>
      <ColorModeToggle />
      <LocaleSwitcher />
    </nav>
  </header>
</template>

<style>

</style>
