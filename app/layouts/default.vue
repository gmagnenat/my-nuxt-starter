<script setup lang="ts">

</script>

<template>
  <div class="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
    <AppHeader />

    <main class="mx-auto max-w-5xl px-4 py-8">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
