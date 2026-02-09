<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const textHTL =
    "Learning software engineering fundamentals with a strong emphasis on modern web technologies and project-based work.";

const textSacre = "Learning blabla Sacre Coeur";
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
        <p class="education-description">{{ t("education.textSacre") }}</p>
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

.education-section {
  margin-bottom: var(--spacing-lg);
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
  transition: all var(--transition-slow);
  position: relative;
  overflow: hidden;
}

.education-card::before {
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

.education-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
}

.education-card:hover::before {
  transform: scaleY(1);
}

.education-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: var(--spacing-sm);
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.education-institution {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0;
  letter-spacing: -0.01em;
}

.education-period {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
  padding: 0.3rem 0.7rem;
  background: rgba(74, 158, 255, 0.06);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  letter-spacing: 0.02em;
}

.education-description {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.75;
  margin: 0;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .education-card {
    padding: var(--spacing-md);
  }

  .education-institution {
    font-size: 1.15rem;
  }

  .education-description {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.5rem;
  }

  .education-card {
    padding: var(--spacing-md) var(--spacing-sm);
    border-radius: var(--radius-lg);
  }

  .education-header {
    flex-direction: column;
    gap: 0.35rem;
  }
}
</style>
