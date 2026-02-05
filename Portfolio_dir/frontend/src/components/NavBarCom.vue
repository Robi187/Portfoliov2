<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import logoUrl from "@/img/logo.png";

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

const activeSection = ref("hero");
const isFloating = ref(false);

function scrollTo(id){
  emit("go", id);
  activeSection.value = id;
}

function updateActiveSection() {
  const sections = items.map(item => ({
    id: item.id,
    element: document.getElementById(item.id)
  })).filter(s => s.element);

  const scrollPosition = window.scrollY + 150;

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i];
    if (section.element && section.element.offsetTop <= scrollPosition) {
      activeSection.value = section.id;
      break;
    }
  }

  // Navbar nur „floating“ darstellen, wenn gescrolled wurde
  isFloating.value = window.scrollY > 0;
}

onMounted(() => {
  window.addEventListener("scroll", updateActiveSection);
  updateActiveSection();
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateActiveSection);
});
</script>

<template>
  <header :class="['navbar', { 'navbar-floating': isFloating }]">
    <img :src="logoUrl" alt="Logo" class="navbar-logo" @click="scrollTo('hero')" />

    <nav class="navbar-nav">
      <button
          v-for="i in items"
          :key="i.id"
          class="nav-link"
          :class="{ 'nav-link-active': activeSection === i.id }"
          @click="scrollTo(i.id)"
      >
        {{ t(`nav.${i.label}`) }}
      </button>
    </nav>

    <div class="navbar-actions">
      <button type="button" class="lang-btn" :class="{ 'lang-btn-active': locale === 'de' }" @click="locale = 'de'">DE</button>
      <button type="button" class="lang-btn" :class="{ 'lang-btn-active': locale === 'en' }" @click="locale = 'en'">EN</button>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--blur-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  max-width: 1400px;
  margin: 0 auto var(--spacing-md);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
  gap: var(--spacing-lg);
}

.navbar-floating {
  top: 1rem;
  border-radius: var(--radius-xl);
}

.navbar-logo {
  height: 40px;
  width: auto;
  object-fit: contain;
  transition: transform var(--transition-base);
  cursor: pointer;
}

.navbar-logo:hover {
  transform: scale(1.05);
}

.navbar-actions {
  display: flex;
  gap: var(--spacing-xs);
  margin-left: auto;
}

.lang-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  background: transparent;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.lang-btn-active {
  background: var(--bg-card);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.lang-btn:hover {
  background: var(--bg-card);
  border-color: var(--accent-primary);
  color: var(--text-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.lang-btn:active {
  transform: translateY(0);
}

.navbar-nav {
  display: flex;
  gap: var(--spacing-sm);
}

.nav-link {
  padding: var(--spacing-xs) var(--spacing-md);
  background: transparent;
  border: none;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.nav-link::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--accent-primary), transparent);
  border-radius: 2px;
  transition: width var(--transition-base);
}

.nav-link::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--bg-card);
  opacity: 0;
  transition: opacity var(--transition-base);
  z-index: -1;
  border-radius: var(--radius-lg);
}

.nav-link:hover {
  color: var(--accent-primary);
  transform: translateY(-1px);
}

.nav-link:hover::before {
  width: 80%;
}

.nav-link:hover::after {
  opacity: 1;
}

.nav-link-active {
  color: var(--accent-primary);
}

.nav-link-active::before {
  width: 80%;
}

.nav-link-active::after {
  opacity: 1;
}

.nav-link:active {
  transform: translateY(0);
}

@media (max-width: 968px) {
  .navbar {
    flex-wrap: wrap;
    padding: var(--spacing-sm) var(--spacing-md);
    gap: var(--spacing-sm);
    border-radius: var(--radius-lg);
  }

  .navbar-brand {
    font-size: 1.1rem;
  }

  .navbar-nav {
    flex-wrap: wrap;
    width: 100%;
    justify-content: center;
    order: 3;
  }

  .navbar-actions {
    order: 2;
  }

  .nav-link {
    font-size: 0.875rem;
    padding: var(--spacing-xs) var(--spacing-sm);
  }
}

@media (max-width: 480px) {
  .navbar {
    border-radius: var(--radius-md);
  }
}
</style>
