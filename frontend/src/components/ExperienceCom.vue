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
        <span class="experience-year">2024</span>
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
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xl);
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

.experience-card {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  transition: all var(--transition-slow);
  position: relative;
  overflow: hidden;
}

.experience-card + .experience-card {
  margin-top: var(--spacing-lg);
}

.experience-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 3px;
  height: 100%;
  background: linear-gradient(180deg, var(--accent-primary), transparent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform var(--transition-slow);
}

.experience-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
}

.experience-card:hover::before {
  transform: scaleY(1);
}

.experience-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: var(--spacing-sm);
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.experience-company {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0;
  letter-spacing: -0.01em;
}

.experience-year {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
  padding: 0.3rem 0.7rem;
  background: rgba(74, 158, 255, 0.06);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  letter-spacing: 0.02em;
}

.experience-description {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.75;
  margin: 0;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .experience-card {
    padding: var(--spacing-md);
  }

  .experience-company {
    font-size: 1.15rem;
  }

  .experience-description {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.5rem;
  }

  .experience-card {
    padding: var(--spacing-md) var(--spacing-sm);
    border-radius: var(--radius-lg);
  }

  .experience-header {
    flex-direction: column;
    gap: 0.35rem;
  }
}
</style>
