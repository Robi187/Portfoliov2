<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();
</script>

<template>
  <section>
    <h2>{{ t("experience.title") }}</h2>

    <div>
      <p>TickTack</p>
      <p>2025</p>
    </div>

    <p>{{ t("experience.textTickTack") }}</p>
  </section>
</template>

<style scoped>

</style>