<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";

const emit = defineEmits(["go"]);

const { t, locale } = useI18n();

const items = [
  { label: "hero", id: "hero" },
  { label: "about", id: "about" },
  { label: "skills", id: "skills" },
  { label: "education", id: "education" },
  { label: "experience", id: "experience" },
  { label: "contact", id: "contact" },
];

function scrollTo(id){
  emit("go", id);
}
</script>

<template>
  <header>
    <span>NavBar</span>

    <button type="button" @click="locale = 'de'">DE</button>
    <button type="button" @click="locale = 'en'">EN</button>

    <nav>
      <button
          v-for="i in items"
          :key="i.id"
          class="link"
          @click="scrollTo(i.id)"
      >
        {{ t(`nav.${i.label}`) }}
      </button>
    </nav>
  </header>
</template>

<style scoped>

</style>
