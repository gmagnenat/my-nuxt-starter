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
    <!-- CSS picks the icon: the server does not know the color mode, so v-if would mismatch. -->
    <Icon
      name="lucide:sun"
      size="20"
      class="hidden dark:inline-block"
    />
    <Icon
      name="lucide:moon-star"
      size="20"
      class="dark:hidden"
    />
  </button>
</template>
