<script setup lang="ts">
import NavBarCom from "@/components/NavBarCom.vue";
import HeroCom from "@/components/HeroCom.vue";
import AboutMeCom from "@/components/AboutMeCom.vue";
import SkillsCom from "@/components/SkillsCom.vue";
import EducationCom from "@/components/EducationCom.vue";
import ExperienceCom from "@/components/ExperienceCom.vue";
import ContactCom from "@/components/ContactCom.vue";
import ImpressumCom from "@/components/ImpressumCom.vue";
import ProjektsCom from "@/components/ProjektsCom.vue";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

</script>

<template>
  <NavBarCom @go="scrollTo" />

  <div id="hero">
    <HeroCom @go="scrollTo" />
  </div>
  <div id="about"><AboutMeCom /></div>
  <div id="skills"><SkillsCom /></div>
  <div id="projects"><ProjektsCom /></div>
  <div id="education"><EducationCom /></div>
  <div id="experience"><ExperienceCom /></div>
  <div id="contact"><ContactCom /></div>
  <ImpressumCom />

</template>

<style scoped>
#hero {
  scroll-margin-top: 80px;
  padding: var(--spacing-xl) var(--spacing-lg) var(--spacing-lg);
  animation: fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

#about,
#skills,
#education,
#experience,
#contact {
  scroll-margin-top: 80px;
  padding: var(--spacing-xl) var(--spacing-lg);
  animation: fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  #hero {
    padding: var(--spacing-lg) var(--spacing-sm) var(--spacing-md);
    scroll-margin-top: 100px;
  }

  #about,
  #skills,
  #education,
  #experience,
  #contact {
    padding: var(--spacing-md) var(--spacing-sm);
    scroll-margin-top: 100px;
  }
}

@media (max-width: 480px) {
  #hero {
    padding: var(--spacing-md) 0.6rem var(--spacing-sm);
    scroll-margin-top: 90px;
  }

  #about,
  #skills,
  #education,
  #experience,
  #contact {
    padding: var(--spacing-sm) 0.6rem;
    scroll-margin-top: 90px;
  }
}
</style>
