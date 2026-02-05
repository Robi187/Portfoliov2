<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();
</script>

<template>
  <section class="experience-section">
    <h2 class="section-title">{{ t("experience.title") }}</h2>

    <div class="experience-card">
      <div class="experience-header">
        <h3 class="experience-company">Samariterbund Wien</h3>
        <span class="experience-year">2025</span>
      </div>
      <p class="experience-description">{{ t("experience.text") }}</p>
    </div>

    <div class="experience-card">
      <div class="experience-header">
        <h3 class="experience-company">Samariterbund Wien</h3>
        <span class="experience-year">2025</span>
      </div>
      <p class="experience-description">{{ t("experience.text") }}</p>
    </div>
    
  </section>
</template>

<style scoped>
.experience-section {
  max-width: 1400px;
  margin: 0 auto;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xl);
  position: relative;
  padding-bottom: var(--spacing-sm);
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: var(--accent-primary);
  border-radius: 2px;
}

.experience-card {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.experience-card + .experience-card {
  margin-top: var(--spacing-xl);
}

.experience-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--accent-primary);
  transform: scaleY(0);
  transition: transform var(--transition-base);
}

.experience-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.experience-card:hover::before {
  transform: scaleY(1);
}

.experience-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: var(--spacing-md);
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.experience-company {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0;
}

.experience-year {
  font-size: 1rem;
  color: var(--text-muted);
  font-weight: 500;
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.experience-description {
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
}

@media (max-width: 768px) {

  .section-title {
    font-size: 2rem;
  }

  .experience-card {
    padding: var(--spacing-lg);
  }

  .experience-company {
    font-size: 1.25rem;
  }

  .experience-description {
    font-size: 1rem;
  }
}
</style>