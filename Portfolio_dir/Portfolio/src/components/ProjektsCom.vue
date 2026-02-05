<script setup>
const projects = [
  {
    title: "Portfolio Website",
    role: "Frontend Development",
    tech: ["Vue 3", "TypeScript", "Vite"],
    description:
      "Modernes, responsives Portfolio mit Dark-Navy-Theme, Smooth-Scrolling und i18n-Unterstützung.",
  },
  {
    title: "UI Component Library",
    role: "Design & Implementation",
    tech: ["Vue 3", "Storybook", "SCSS"],
    description:
      "Wiederverwendbare UI-Komponenten mit Fokus auf Accessibility, Konsistenz und Dark-Mode-Design.",
  },
  {
    title: "Fullstack Lernprojekt",
    role: "Fullstack Basics",
    tech: ["Node.js", "Express", "MongoDB"],
    description:
      "Kleines Lernprojekt mit REST-API, Auth-Flow und einer einfachen Vue-Frontend-Anbindung.",
  },
];
</script>

<template>
  <section class="projects-section">
    <div class="projects-header">
      <h2 class="section-title">Projects</h2>
      <p class="projects-description">
        Eine Auswahl an Projekten, die meinen aktuellen Skill-Stand und meinen Fokus auf sauberes UI-Design zeigen.
      </p>
    </div>

    <div class="projects-grid">
      <article
        v-for="p in projects"
        :key="p.title"
        class="project-card"
      >
        <header class="project-header">
          <h3 class="project-title">{{ p.title }}</h3>
          <span class="project-role">{{ p.role }}</span>
        </header>

        <p class="project-description">
          {{ p.description }}
        </p>

        <div class="project-meta">
          <span
            v-for="tech in p.tech"
            :key="tech"
            class="project-tag"
          >
            {{ tech }}
          </span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  max-width: 1400px;
  margin: 0 auto;
}

.projects-header {
  margin-bottom: var(--spacing-xl);
  max-width: 700px;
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

.projects-description {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--spacing-lg);
}

.project-card {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.project-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top left, rgba(74, 158, 255, 0.18), transparent 55%);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.project-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
  transform: translateY(-3px);
}

.project-card:hover::before {
  opacity: 1;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.project-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.project-role {
  font-size: 0.9rem;
  color: var(--text-muted);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
}

.project-description {
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin: var(--spacing-sm) 0 var(--spacing-md);
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}

.project-tag {
  font-size: 0.85rem;
  font-weight: 500;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: 999px;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  background: rgba(10, 25, 41, 0.6);
  backdrop-filter: blur(8px);
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }

  .projects-header {
    margin-bottom: var(--spacing-lg);
  }

  .project-card {
    padding: var(--spacing-lg);
  }
}
</style>

