<script setup lang="ts">
import NavBarCom from "@/components/NavBarCom.vue";
import HeroCom from "@/components/HeroCom.vue";
import AboutMeCom from "@/components/AboutMeCom.vue";
import SkillsCom from "@/components/SkillsCom.vue";
import EducationCom from "@/components/EducationCom.vue";
import ExperienceCom from "@/components/ExperienceCom.vue";
import ContactCom from "@/components/ContactCom.vue";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

</script>

<template>
  <NavBarCom @go="scrollTo" />
  
  <div id="hero"><HeroCom /></div>
  <div id="about"><AboutMeCom /></div>
  <div id="skills"><SkillsCom /></div>
  <div id="education"><EducationCom /></div>
  <div id="experience"><ExperienceCom /></div>
  <div id="contact"><ContactCom /></div>
</template>

<style scoped>

</style>