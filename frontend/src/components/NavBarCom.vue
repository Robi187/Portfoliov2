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
  { label: "projects", id: "projects" },
  { label: "education", id: "education" },
  { label: "experience", id: "experience" },
  { label: "contact", id: "contact" },


];

const activeSection = ref("hero");
const isFloating = ref(false);
const mobileMenuOpen = ref(false);

function scrollTo(id) {
  emit("go", id);
  activeSection.value = id;
  mobileMenuOpen.value = false;
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value;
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

    <!-- Mobile hamburger button -->
    <button
        type="button"
        class="mobile-menu-btn"
        :class="{ 'mobile-menu-btn-open': mobileMenuOpen }"
        @click="toggleMobileMenu"
        aria-label="Menu"
    >
      <span class="hamburger-line hamburger-line-1"></span>
      <span class="hamburger-line hamburger-line-2"></span>
      <span class="hamburger-line hamburger-line-3"></span>
    </button>

    <!-- Mobile dropdown -->
    <nav class="mobile-dropdown" :class="{ 'mobile-dropdown-open': mobileMenuOpen }">
      <button
          v-for="i in items"
          :key="'m-' + i.id"
          class="mobile-nav-link"
          :class="{ 'mobile-nav-link-active': activeSection === i.id }"
          @click="scrollTo(i.id)"
      >
        {{ t(`nav.${i.label}`) }}
      </button>
    </nav>
  </header>
</template>

<style scoped>
/* ───── Base navbar ───── */
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem var(--spacing-lg);
  background: var(--blur-bg);
  backdrop-filter: blur(16px) saturate(1.6);
  -webkit-backdrop-filter: blur(16px) saturate(1.6);
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  max-width: 1400px;
  margin: 0 auto var(--spacing-md);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
  gap: var(--spacing-lg);
  flex-wrap: wrap;
}

.navbar-floating {
  top: 0.75rem;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}

.navbar-logo {
  height: 36px;
  width: auto;
  object-fit: contain;
  transition: transform var(--transition-base), opacity var(--transition-base);
  cursor: pointer;
  opacity: 0.9;
}

.navbar-logo:hover {
  transform: scale(1.06);
  opacity: 1;
}

/* ───── Desktop nav links ───── */
.navbar-nav {
  display: flex;
  gap: 0.25rem;
  flex: 1;
  justify-content: center;
}

.nav-link {
  padding: 0.45rem 0.9rem;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
  letter-spacing: 0.01em;
}

.nav-link::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: var(--accent-primary);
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
  background: rgba(74, 158, 255, 0.06);
  opacity: 0;
  transition: opacity var(--transition-base);
  z-index: -1;
  border-radius: var(--radius-md);
}

.nav-link:hover {
  color: var(--text-primary);
}

.nav-link:hover::before {
  width: 60%;
}

.nav-link:hover::after {
  opacity: 1;
}

.nav-link-active {
  color: var(--accent-primary);
  font-weight: 600;
}

.nav-link-active::before {
  width: 60%;
}

.nav-link-active::after {
  opacity: 1;
}

.nav-link:active {
  transform: scale(0.97);
}

/* ───── Lang buttons ───── */
.navbar-actions {
  display: flex;
  gap: 0.4rem;
  flex-shrink: 0;
}

.lang-btn {
  padding: 0.35rem 0.85rem;
  background: transparent;
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
  letter-spacing: 0.04em;
}

.lang-btn-active {
  background: rgba(74, 158, 255, 0.1);
  border-color: rgba(74, 158, 255, 0.35);
  color: var(--accent-primary);
}

.lang-btn:hover {
  background: rgba(74, 158, 255, 0.08);
  border-color: rgba(74, 158, 255, 0.3);
  color: var(--text-primary);
}

.lang-btn:active {
  transform: scale(0.96);
}

/* ───── Hamburger button (hidden on desktop) ───── */
.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 0;
  background: transparent;
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
  flex-shrink: 0;
}

.mobile-menu-btn:hover {
  border-color: var(--border-hover);
  background: rgba(74, 158, 255, 0.06);
}

.mobile-menu-btn:active {
  transform: scale(0.94);
}

.hamburger-line {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--text-secondary);
  border-radius: 2px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

/* Animate to X when open */
.mobile-menu-btn-open .hamburger-line-1 {
  transform: translateY(7px) rotate(45deg);
}

.mobile-menu-btn-open .hamburger-line-2 {
  opacity: 0;
  transform: scaleX(0);
}

.mobile-menu-btn-open .hamburger-line-3 {
  transform: translateY(-7px) rotate(-45deg);
}

/* ───── Mobile dropdown (hidden on desktop) ───── */
.mobile-dropdown {
  display: none;
  width: 100%;
  flex-direction: column;
  gap: 0.25rem;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1),
  opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1),
  padding 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0;
}

.mobile-dropdown-open {
  max-height: 400px;
  opacity: 1;
  padding-top: 0.5rem;
}

.mobile-nav-link {
  width: 100%;
  padding: 0.7rem 1rem;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-base);
  text-align: left;
  letter-spacing: 0.01em;
}

.mobile-nav-link:hover {
  background: rgba(74, 158, 255, 0.06);
  color: var(--text-primary);
}

.mobile-nav-link:active {
  transform: scale(0.98);
}

.mobile-nav-link-active {
  color: var(--accent-primary);
  font-weight: 600;
  background: rgba(74, 158, 255, 0.08);
}

/* ───── Responsive: show hamburger, hide desktop nav ───── */
@media (max-width: 768px) {
  .navbar {
    padding: 0.6rem 0.75rem;
    gap: 0;
    border-radius: var(--radius-lg);
    margin-left: 0.5rem;
    margin-right: 0.5rem;
    justify-content: flex-start;
  }

  .navbar-floating {
    top: 0.5rem;
  }

  .navbar-logo {
    height: 30px;
    margin-right: auto;
  }

  /* Hide the desktop horizontal nav */
  .navbar-nav {
    display: none;
  }

  /* Show hamburger */
  .mobile-menu-btn {
    display: flex;
    order: 3;
  }

  /* Show mobile dropdown container */
  .mobile-dropdown {
    display: flex;
    order: 4;
  }

  .navbar-actions {
    order: 2;
    margin-right: 0.5rem;
  }

  .lang-btn {
    padding: 0.3rem 0.65rem;
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 0.5rem 0.6rem;
    border-radius: var(--radius-md);
  }

  .navbar-floating {
    top: 0.35rem;
  }

  .navbar-logo {
    height: 26px;
  }

  .mobile-menu-btn {
    width: 36px;
    height: 36px;
  }

  .hamburger-line {
    width: 16px;
  }

  .mobile-nav-link {
    padding: 0.6rem 0.75rem;
    font-size: 0.85rem;
  }
}
</style>
