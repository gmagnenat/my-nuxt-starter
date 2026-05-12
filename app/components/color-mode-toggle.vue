<script setup lang="ts">
const colorMode = useColorMode();

function toggle() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}
</script>

<template>
  <button
    type="button"
    aria-label="Toggle dark mode"
    class="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
    @click="toggle"
  >
    <span v-if="colorMode.value === 'dark'">☀️</span>
    <span v-else>🌙</span>
  </button>
</template>
