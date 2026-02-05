<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const skills = ["HTML", "CSS", "JavaScript", "Vue", "Node.js"];

// Icon URLs von CDN für bessere Qualität
const skillIcons = {
  "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "Vue": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
};

const skillColors = {
  "HTML": "#E34F26",
  "CSS": "#1572B6",
  "JavaScript": "#F7DF1E",
  "Vue": "#4FC08D",
  "Node.js": "#339933"
};

const skillLinks = {
  "HTML": "https://developer.mozilla.org/de/docs/Web/HTML",
  "CSS": "https://developer.mozilla.org/de/docs/Web/CSS",
  "JavaScript": "https://developer.mozilla.org/de/docs/Web/JavaScript",
  "Vue": "https://vuejs.org/",
  "Node.js": "https://nodejs.org/"
};
</script>

<template>
  <section class="skills-section">
    <div class="skills-header">
      <h2 class="section-title">{{ t("skills.title") }}</h2>
      <p class="skills-description">{{ t("skills.text") }}</p>
    </div>

    <div class="skills-grid">
      <a 
        v-for="s in skills" 
        :key="s" 
        :href="skillLinks[s]"
        target="_blank"
        rel="noreferrer"
        class="skill-badge"
        :style="{ '--skill-color': skillColors[s] }"
      >
        <img 
          v-if="skillIcons[s]" 
          :src="skillIcons[s]" 
          :alt="s + ' icon'"
          class="skill-icon"
        />
        <span class="skill-name">{{ s }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  max-width: 1400px;
  margin: 0 auto;
}

.skills-header {
  margin-bottom: var(--spacing-xl);
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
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

.skills-description {
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.8;
  max-width: 700px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--spacing-lg);
  max-width: 900px;
  margin: 0 auto;
  justify-items: center;
}

.skill-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg) var(--spacing-md);
  background: var(--bg-card);
  border: 2px solid var(--border-color);
  border-radius: var(--radius-xl);
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
  min-height: 180px;
  aspect-ratio: 1 / 1;
  width: 100%;
  max-width: 180px;
  text-decoration: none;
}

.skill-badge::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--skill-color, var(--accent-primary)) 0%, transparent 100%);
  opacity: 0;
  transition: opacity var(--transition-base);
  z-index: 0;
}

.skill-badge::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(74, 158, 255, 0.1);
  transform: translate(-50%, -50%);
  transition: width 0.6s ease, height 0.6s ease;
  z-index: 0;
}

.skill-icon {
  width: 72px;
  height: 72px;
  object-fit: contain;
  transition: all var(--transition-base);
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
  pointer-events: none;
}

.skill-name {
  position: relative;
  z-index: 1;
  transition: color var(--transition-base);
}

.skill-badge:hover {
  background: var(--bg-card-hover);
  border-color: var(--skill-color, var(--accent-primary));
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(74, 158, 255, 0.1);
}

.skill-badge:hover::before {
  opacity: 0.1;
}

.skill-badge:hover::after {
  width: 200px;
  height: 200px;
}

.skill-badge:hover .skill-icon {
  transform: scale(1.1) rotate(5deg);
  filter: drop-shadow(0 4px 8px rgba(74, 158, 255, 0.3));
}

.skill-badge:hover .skill-name {
  color: var(--skill-color, var(--accent-primary));
}

.skill-badge:active {
  transform: translateY(-2px) scale(1);
}

@media (max-width: 768px) {

  .section-title {
    font-size: 2rem;
  }

  .skills-description {
    font-size: 1rem;
  }

  .skills-grid {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: var(--spacing-md);
  }

  .skill-badge {
    font-size: 0.9rem;
    padding: var(--spacing-md);
    min-height: 120px;
  }

  .skill-icon {
    width: 48px;
    height: 48px;
  }
}
</style>