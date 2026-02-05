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
/* Main container spacing - Komponenten näher zusammen */
#hero {
  scroll-margin-top: 100px;
  padding: var(--spacing-2xl) var(--spacing-md) var(--spacing-lg);
  animation: fadeInUp 0.6s ease-out;
}

#about,
#skills,
#education,
#experience,
#contact {
  scroll-margin-top: 100px;
  padding: var(--spacing-lg) var(--spacing-md);
  animation: fadeInUp 0.6s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  #hero {
    padding: var(--spacing-xl) var(--spacing-sm) var(--spacing-md);
    scroll-margin-top: 120px;
  }

  #about,
  #skills,
  #education,
  #experience,
  #contact {
    padding: var(--spacing-md) var(--spacing-sm);
    scroll-margin-top: 120px;
  }
}
</style>