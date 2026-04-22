<script setup>
import { useI18n } from "vue-i18n";
import { onMounted, onUnmounted, ref } from "vue";
import avatarUrl from "@/img/image.png";

const emit = defineEmits(["go"]);
const { t } = useI18n();

const githubUrl = "https://github.com/Robi187";
const linkedinUrl = "https://www.linkedin.com/in/robin-chouk%C3%A9r-2949633aa/";

// Typewriter effect
const roles = ["Software Developer", "Web Developer", "Vue.js Enthusiast", "UI/UX Lover"];
const displayedRole = ref("");
const roleIndex = ref(0);
const charIndex = ref(0);
const deleting = ref(false);
let timer = null;

function typeWriter() {
  const current = roles[roleIndex.value];
  if (!deleting.value) {
    displayedRole.value = current.substring(0, charIndex.value + 1);
    charIndex.value++;
    if (charIndex.value === current.length) {
      deleting.value = true;
      timer = setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    displayedRole.value = current.substring(0, charIndex.value - 1);
    charIndex.value--;
    if (charIndex.value === 0) {
      deleting.value = false;
      roleIndex.value = (roleIndex.value + 1) % roles.length;
    }
  }
  timer = setTimeout(typeWriter, deleting.value ? 60 : 90);
}

onMounted(() => { timer = setTimeout(typeWriter, 500); });
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <div class="hero-container">
    <!-- Animated background -->
    <div class="hero-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-overlay"></div>
    </div>

    <!-- Left: Text content -->
    <div class="hero-content">
      <div class="hero-badge">
        <span class="badge-dot"></span>
        Available for work
      </div>

      <h1 class="hero-title">
        Robin<br/>
        <span class="hero-title-accent">Choukér</span>
      </h1>

      <div class="hero-role-wrapper">
        <span class="hero-role-text">{{ displayedRole }}</span>
        <span class="cursor">|</span>
      </div>

      <div class="hero-divider"></div>

      <div class="hero-links">
        <a :href="githubUrl" target="_blank" rel="noreferrer" class="social-link" aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" class="social-icon">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <span>GitHub</span>
        </a>
        <a :href="linkedinUrl" target="_blank" rel="noreferrer" class="social-link" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" class="social-icon">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          <span>LinkedIn</span>
        </a>
      </div>

      <div class="hero-actions">
        <button type="button" class="btn btn-primary" @click="emit('go', 'contact')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
          </svg>
          {{ t("hero.contact") }}
        </button>
        <a href="/cv/CV.pdf" download="CV.pdf" class="btn btn-secondary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          {{ t("hero.cv") }}
        </a>
      </div>
    </div>

    <!-- Right: Image -->
    <div class="hero-image-wrapper">
      <div class="image-ring image-ring-outer"></div>
      <div class="image-ring image-ring-inner"></div>
      <div class="hero-image-container">
        <img :src="avatarUrl" alt="Robin Choukér" class="hero-image" />
        <div class="image-glow"></div>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-number">3+</span>
          <span class="stat-label">Jahre Erfahrung</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat-number">10+</span>
          <span class="stat-label">Projekte</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

/* ── Base ── */
.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-xl) var(--spacing-lg);
  min-height: 90vh;
  position: relative;
  overflow: hidden;
}

/* ── Animated background ── */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.18;
}

.orb-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, #4a9eff, transparent);
  top: -150px; left: -100px;
  animation: float1 12s ease-in-out infinite;
}

.orb-2 {
  width: 350px; height: 350px;
  background: radial-gradient(circle, #7c5cff, transparent);
  bottom: -100px; right: 100px;
  animation: float2 15s ease-in-out infinite;
}

.orb-3 {
  width: 250px; height: 250px;
  background: radial-gradient(circle, #00d4aa, transparent);
  top: 50%; right: -80px;
  animation: float3 10s ease-in-out infinite;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
      linear-gradient(rgba(74,158,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(74,158,255,0.04) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent);
}

@keyframes float1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(30px, 40px) scale(1.1); }
}
@keyframes float2 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-25px, -35px); }
}
@keyframes float3 {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

/* ── Content ── */
.hero-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  position: relative;
  z-index: 1;
  animation: fadeUp 0.8s ease both;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Badge ── */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  font-weight: 500;
  color: #00d4aa;
  background: rgba(0, 212, 170, 0.08);
  border: 1px solid rgba(0, 212, 170, 0.25);
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  width: fit-content;
  letter-spacing: 0.03em;
}

.badge-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #00d4aa;
  box-shadow: 0 0 6px #00d4aa;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(0.85); }
}

/* ── Title ── */
.hero-title {
  font-family: 'Syne', sans-serif;
  font-size: 4.5rem;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.0;
  letter-spacing: -0.04em;
  margin: 0;
}

.hero-title-accent {
  background: linear-gradient(135deg, #4a9eff 0%, #7c5cff 60%, #00d4aa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── Typewriter ── */
.hero-role-wrapper {
  display: flex;
  align-items: center;
  gap: 2px;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--text-secondary);
  min-height: 1.8rem;
}

.hero-role-text { color: var(--accent-primary); }

.cursor {
  color: var(--accent-primary);
  animation: blink 1s step-end infinite;
  font-weight: 300;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* ── Divider ── */
.hero-divider {
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-primary), transparent);
  border-radius: 2px;
}

/* ── Social links ── */
.hero-links {
  display: flex;
  gap: 0.75rem;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  text-decoration: none;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  transition: all 0.2s ease;
}

.social-link:hover {
  color: var(--accent-primary);
  border-color: rgba(74, 158, 255, 0.4);
  background: rgba(74, 158, 255, 0.05);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(74, 158, 255, 0.1);
}

.social-icon { width: 16px; height: 16px; }

/* ── Buttons ── */
.hero-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.6rem;
  border: none;
  border-radius: var(--radius-lg);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;
  letter-spacing: 0.01em;
}

.btn-icon { width: 16px; height: 16px; flex-shrink: 0; }

.btn-primary {
  background: linear-gradient(135deg, #4a9eff, #7c5cff);
  color: white;
  box-shadow: 0 4px 20px rgba(74, 158, 255, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(74, 158, 255, 0.45);
}

.btn-secondary {
  background: transparent;
  color: var(--text-secondary);
  border: 1.5px solid var(--border-color);
}

.btn-secondary:hover {
  border-color: rgba(74, 158, 255, 0.5);
  color: var(--accent-primary);
  background: rgba(74, 158, 255, 0.06);
  transform: translateY(-2px);
}

/* ── Image side ── */
.hero-image-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-lg);
  position: relative;
  z-index: 1;
  animation: fadeUp 0.8s 0.2s ease both;
}

.image-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(74, 158, 255, 0.15);
  pointer-events: none;
}

.image-ring-outer {
  width: 340px; height: 340px;
  animation: spin 20s linear infinite;
  border-style: dashed;
}

.image-ring-inner {
  width: 280px; height: 280px;
  animation: spin 14s linear infinite reverse;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.hero-image-container {
  position: relative;
  width: 240px; height: 240px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 0 0 4px rgba(74,158,255,0.15), 0 20px 60px rgba(0,0,0,0.4);
  flex-shrink: 0;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.hero-image-container:hover .hero-image {
  transform: scale(1.05);
}

.image-glow {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(74,158,255,0.12), transparent 60%);
  pointer-events: none;
}

/* ── Stats ── */
.hero-stats {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  padding: 0.9rem 1.5rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
}

.stat-number {
  font-family: 'Syne', sans-serif;
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--accent-primary);
  line-height: 1;
}

.stat-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  color: var(--text-muted);
  font-weight: 500;
  white-space: nowrap;
}

.stat-divider {
  width: 1px;
  height: 36px;
  background: var(--border-color);
}

/* ── Responsive ── */
@media (max-width: 968px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    min-height: auto;
    padding: var(--spacing-lg) var(--spacing-md);
    gap: var(--spacing-xl);
  }

  .hero-title { font-size: 3rem; }
  .hero-badge, .hero-links, .hero-actions { justify-content: center; margin: 0 auto; }
  .hero-divider { margin: 0 auto; }
  .hero-image-wrapper { order: -1; }
  .hero-image-container { width: 200px; height: 200px; }
  .image-ring-outer { width: 280px; height: 280px; }
  .image-ring-inner { width: 230px; height: 230px; }
}

@media (max-width: 480px) {
  .hero-title { font-size: 2.2rem; }
  .hero-actions { flex-direction: column; width: 100%; }
  .btn { width: 100%; justify-content: center; }
  .hero-image-container { width: 160px; height: 160px; }
  .image-ring-outer { width: 220px; height: 220px; }
  .image-ring-inner { width: 185px; height: 185px; }
}
</style>