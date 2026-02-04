<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();

</script>

<template>
<h2>{{t("about.title")}}</h2>
  <span>{{t("about.text")}}</span>
</template>

<style scoped>

</style>