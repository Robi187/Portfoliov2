<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();

</script>

<template>
  <section class="about-section">
    <div class="about-container">
      <h2 class="section-title">{{t("about.title")}}</h2>
      <p class="about-text">{{t("about.text")}}</p>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  max-width: 1400px;
  margin: 0 auto;
}

.about-container {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  transition: all var(--transition-slow);
  position: relative;
  overflow: hidden;
}

.about-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 3px;
  height: 100%;
  background: linear-gradient(180deg, var(--accent-primary), transparent);
  opacity: 0;
  transition: opacity var(--transition-slow);
}

.about-container:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
}

.about-container:hover::before {
  opacity: 1;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
  position: relative;
  padding-bottom: var(--spacing-sm);
  letter-spacing: -0.02em;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 48px;
  height: 2.5px;
  background: var(--accent-primary);
  border-radius: 2px;
}

.about-text {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.75;
  max-width: 740px;
}

@media (max-width: 768px) {
  .about-container {
    padding: var(--spacing-lg) var(--spacing-md);
  }

  .section-title {
    font-size: 1.75rem;
  }

  .about-text {
    font-size: 0.95rem;
    line-height: 1.7;
  }
}

@media (max-width: 480px) {
  .about-container {
    padding: var(--spacing-md);
    border-radius: var(--radius-lg);
  }

  .section-title {
    font-size: 1.5rem;
  }
}
</style>
