<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const skills = ["HTML", "CSS", "JavaScript", "Vue", "Node.js"];
</script>

<template>
  <section>
    <div>
      <h2>{{ t("skills.title") }}</h2>
      <p>{{ t("skills.text") }}</p>
    </div>

    <div>
      <button v-for="s in skills" :key="s" type="button">
        {{ s }}
      </button>
    </div>
  </section>
</template>

<style scoped>

</style>