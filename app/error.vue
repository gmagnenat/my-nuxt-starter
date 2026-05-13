<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

function handleClearError() {
  clearError({ redirect: "/" });
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
    <div class="text-center">
      <h1 class="text-6xl font-bold">
        {{ props.error.statusCode || $t("error.fallback") }}
      </h1>
      <p class="mt-4 text-lg text-gray-600 dark:text-gray-400">
        {{ props.error.statusMessage || "Something went wrong" }}
      </p>
      <button
        type="button"
        class="mt-8 rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
        @click="handleClearError"
      >
        {{ $t("common.goHome") }}
      </button>
    </div>
  </div>
</template>
