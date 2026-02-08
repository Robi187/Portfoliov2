<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const textHTL =
    "Learning software engineering fundamentals with a strong emphasis on modern web technologies and project-based work.";

const textSacre = "Learning blabla Sacre Coeur"
</script>

<template>
  <div class="education-wrapper">
    <h2 class="section-title">{{ t("education.title") }}</h2>

    <section class="education-section">
      <div class="education-card">
        <div class="education-header">
          <h3 class="education-institution">HTL RENNWEG</h3>
          <span class="education-period">{{ t("education.since") }} 2025</span>
        </div>

        <p class="education-description">{{ t("education.textHTL") }}</p>
      </div>
    </section>

    <section class="education-section">
      <div class="education-card">
        <div class="education-header">
          <h3 class="education-institution">Sacre Coeur Wien</h3>
          <span class="education-period">{{ t("education.from") }} 2016-2022</span>
        </div>
        <p class="education-description">{{t("education.textSacre")}}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.education-wrapper {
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

.education-section {
  margin-bottom: var(--spacing-xl);
}

.education-section:last-child {
  margin-bottom: 0;
}

.education-card {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.education-card::before {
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

.education-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.education-card:hover::before {
  transform: scaleY(1);
}

.education-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: var(--spacing-md);
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.education-institution {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0;
}

.education-period {
  font-size: 1rem;
  color: var(--text-muted);
  font-weight: 500;
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.education-description {
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
}

@media (max-width: 768px) {

  .section-title {
    font-size: 2rem;
  }

  .education-card {
    padding: var(--spacing-lg);
  }

  .education-institution {
    font-size: 1.25rem;
  }

  .education-description {
    font-size: 1rem;
  }
}
</style>