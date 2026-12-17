<script setup lang="ts">
const { t } = useI18n();
const colorMode = useColorMode();

function toggle() {
  colorMode.preference = colorMode.value === "dark"
    ? "light"
    : "dark";
}
</script>

<template>
  <button
    type="button"
    :aria-label="t('common.toggleDarkMode')"
    class="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
    @click="toggle"
  >
    <Icon
      v-if="colorMode.value === 'dark'"
      name="lucide:sun"
      size="20"
    />
    <Icon
      v-else
      name="lucide:moon-star"
      size="20"
    />
  </button>
</template>
