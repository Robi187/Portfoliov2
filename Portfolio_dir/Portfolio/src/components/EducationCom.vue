<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const textHTL =
    "Learning software engineering fundamentals with a strong emphasis on modern web technologies and project-based work.";

const textSacre = "Learning blabla Sacre Coeur"
</script>

<template>
  <section>
    <h2>{{ t("education.title") }}</h2>

    <div>
      <p>HTL RENNWEG</p>
      <p>{{ t("education.since") }} 2025</p>
    </div>

    <p>{{ t("education.textHTL") }}</p>
  </section>
  <section>
    <div>
      <p>Sacre Coeur Wien</p>
      <p>{{ t("education.from") }} 2016-2022</p>
    </div>
    <p>{{t("education.textSacre")}}</p>
  </section>
</template>


<style scoped>

</style>