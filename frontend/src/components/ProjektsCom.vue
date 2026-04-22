<script setup>
import { useI18n } from "vue-i18n";
import { useProjectsStore } from "@/stores/projectsStore.js";
import { ref } from "vue";

const { t } = useI18n();
const store = useProjectsStore();
const projects = store.projects;

const selected = ref(null);
</script>

<template>
  <section class="projects-section">
    <div class="projects-header">
      <h2 class="section-title">Projects</h2>
      <p class="projects-description">{{ t("projects.description") }}</p>
    </div>

    <div class="projects-grid">
      <article
          v-for="p in projects"
          :key="p.id"
          class="project-card"
          @click="selected = p"
      >
        <div class="project-image">
          <img v-if="p.image" :src="p.image" :alt="p.title" class="project-img" />
          <div v-else class="project-img-placeholder">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="placeholder-icon">
              <rect x="6" y="10" width="36" height="28" rx="3" stroke="currentColor" stroke-width="2"/>
              <circle cx="17" cy="20" r="4" stroke="currentColor" stroke-width="2"/>
              <path d="M6 32l10-8 7 6 6-5 13 11" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            <span class="placeholder-label">{{ p.title }}</span>
          </div>
        </div>

        <div class="project-body">
          <header class="project-header">
            <h3 class="project-title">{{ p.title }}</h3>
            <span class="project-role">{{ p.role }}</span>
          </header>
          <p class="project-description">{{ p.description }}</p>
          <div class="project-meta">
            <span v-for="tech in p.tech" :key="tech" class="project-tag">{{ tech }}</span>
          </div>
          <div class="project-links">
            <a v-if="p.github" :href="p.github" target="_blank" rel="noopener noreferrer"
               class="project-link" @click.stop>
              <svg viewBox="0 0 24 24" fill="currentColor" class="link-icon">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a v-if="p.live" :href="p.live" target="_blank" rel="noopener noreferrer"
               class="project-link project-link-live" @click.stop>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="link-icon">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Live
            </a>
          </div>
        </div>
      </article>
    </div>

    <!-- Modal -->
    <Transition name="modal">
      <div v-if="selected" class="modal-backdrop" @click.self="selected = null">
        <div class="modal">
          <button class="modal-close" @click="selected = null">✕</button>

          <div class="modal-image">
            <img v-if="selected.image" :src="selected.image" :alt="selected.title" class="modal-img" />
            <div v-else class="project-img-placeholder">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="placeholder-icon">
                <rect x="6" y="10" width="36" height="28" rx="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="17" cy="20" r="4" stroke="currentColor" stroke-width="2"/>
                <path d="M6 32l10-8 7 6 6-5 13 11" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <div class="modal-body">
            <div class="modal-header">
              <h2 class="modal-title">{{ selected.title }}</h2>
              <span class="project-role">{{ selected.role }}</span>
            </div>
            <p class="modal-description">{{ selected.description }}</p>
            <div class="project-meta">
              <span v-for="tech in selected.tech" :key="tech" class="project-tag">{{ tech }}</span>
            </div>
            <div class="project-links">
              <a v-if="selected.github" :href="selected.github" target="_blank" rel="noopener noreferrer" class="project-link">
                <svg viewBox="0 0 24 24" fill="currentColor" class="link-icon">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a v-if="selected.live" :href="selected.live" target="_blank" rel="noopener noreferrer" class="project-link project-link-live">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="link-icon">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Live
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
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
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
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

.projects-description {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

/* ── Grid ── */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 300px));
  justify-content: center;
  gap: var(--spacing-lg);
}

/* ── Card ── */
.project-card {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
  position: relative;
  cursor: pointer;
}

.project-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top left, rgba(74, 158, 255, 0.1), transparent 55%);
  opacity: 0;
  transition: opacity var(--transition-base);
  pointer-events: none;
  z-index: 0;
}

.project-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.project-card:hover::before { opacity: 1; }

/* ── Image area ── */
.project-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.project-card:hover .project-img { transform: scale(1.04); }

.project-img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  background: linear-gradient(135deg, var(--bg-secondary), var(--bg-card));
}

.placeholder-icon {
  width: 48px;
  height: 48px;
  color: rgba(74, 158, 255, 0.25);
}

.placeholder-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.6;
}

/* ── Body ── */
.project-body {
  padding: var(--spacing-sm);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  flex: 1;
  position: relative;
  z-index: 1;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.project-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  letter-spacing: -0.01em;
}

.project-role {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-muted);
  padding: 0.2rem 0.6rem;
  background: rgba(74, 158, 255, 0.06);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  white-space: nowrap;
}

.project-description {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 0;
  flex: 1;
}

/* ── Tech tags ── */
.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.project-tag {
  font-size: 0.78rem;
  font-weight: 500;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  color: var(--accent-primary);
  background: rgba(74, 158, 255, 0.06);
  letter-spacing: 0.01em;
}

/* ── Links ── */
.project-links {
  display: flex;
  gap: 0.6rem;
  margin-top: var(--spacing-xs);
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  border: 1.5px solid var(--border-color);
  color: var(--text-secondary);
  background: transparent;
  transition: all var(--transition-base);
  letter-spacing: 0.01em;
}

.project-link:hover {
  border-color: rgba(74, 158, 255, 0.4);
  color: var(--accent-primary);
  background: rgba(74, 158, 255, 0.06);
}

.project-link-live {
  border-color: rgba(74, 158, 255, 0.25);
  color: var(--accent-primary);
}

.project-link-live:hover {
  background: rgba(74, 158, 255, 0.1);
  border-color: rgba(74, 158, 255, 0.5);
}

.link-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* ── Modal ── */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.modal {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  max-width: 620px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5);
  position: relative;
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  background: rgba(0,0,0,0.4);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition-base);
}

.modal-close:hover { background: rgba(74, 158, 255, 0.2); }

.modal-image {
  width: 100%;
  height: 280px;
  overflow: hidden;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
}

.modal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.modal-description {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
}

/* ── Modal Transition ── */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-active .modal,
.modal-leave-active .modal {
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal,
.modal-leave-to .modal {
  transform: scale(0.95);
  opacity: 0;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .section-title { font-size: 1.75rem; }
  .projects-grid { grid-template-columns: 1fr; }
  .modal-image { height: 200px; }
}

@media (max-width: 480px) {
  .section-title { font-size: 1.5rem; }
  .project-title { font-size: 1rem; }
}
</style>