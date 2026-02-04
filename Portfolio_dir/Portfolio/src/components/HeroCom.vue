<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const githubUrl = "https://github.com/";
const linkedinUrl = "https://www.linkedin.com/";
const avatarUrl = "https://placehold.co/300x380/png";
</script>

<template>
  <div>
    <div>
      <h1>Robin Choukér</h1>
      <p>{{ t("hero.role") }}</p>
      <p>{{ t("hero.text") }}</p>

      <p>
        <a :href="githubUrl" rel="noreferrer">GitHub</a>
        |
        <a :href="linkedinUrl" rel="noreferrer">LinkedIn</a>
      </p>

      <button type="button">{{ t("hero.contact") }}</button>
      <button type="button">{{ t("hero.cv") }}</button>
    </div>

    <div>
      <img :src="avatarUrl" alt="Portrait" />
      <p>{{ t("hero.caption") }}</p>
    </div>
  </div>
</template>

<style scoped>

</style>