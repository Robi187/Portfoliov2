<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const categories = [
  {
    key: "frontend",
    skills: [
      { name: "HTML",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",       url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",          url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "Vue.js",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",       url: "https://vuejs.org/" },
    ],
  },
  {
    key: "backend",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org/" },
      { name: "PHP",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",       url: "https://www.php.net/" },
      { name: "Java",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",     url: "https://www.java.com/" },
      { name: "Python",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://www.python.org/" },
      { name: "MySQL",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",   url: "https://www.mysql.com/" },
    ],
  },
  {
    key: "devops",
    skills: [
      { name: "Linux",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",   url: "https://www.linux.org/" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", url: "https://www.docker.com/" },
    ],
  },
  {
    key: "tools",
    skills: [
      { name: "Git",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",           url: "https://git-scm.com/" },
    ],
  },
  {
    key: "cms",
    skills: [
      { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",     url: "https://wordpress.org/" },
      { name: "TYPO3",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typo3/typo3-original.svg",          url: "https://typo3.org/" },
    ],
  },
];
</script>

<template>
  <section class="skills-section">
    <h2 class="section-title">{{ t("skills.title") }}</h2>
    <p class="section-subtitle">{{ t("skills.text") }}</p>

    <div class="skills-categories">
      <div v-for="cat in categories" :key="cat.key" class="category">
        <h3 class="category-label">{{ cat.key }}</h3>
        <div class="category-grid">
          <a
              v-for="s in cat.skills"
              :key="s.name"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              class="skill-badge"
          >
            <div class="skill-icon-wrapper">
              <img :src="s.icon" :alt="s.name" class="skill-icon" />
            </div>
            <span class="skill-name">{{ s.name }}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  position: relative;
  display: inline-block;
  padding-bottom: var(--spacing-sm);
  letter-spacing: -0.02em;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 48px;
  height: 2.5px;
  background: var(--accent-primary);
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1rem;
  color: var(--text-muted);
  margin-bottom: var(--spacing-2xl);
  letter-spacing: 0.01em;
}

.skills-categories {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

.category-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-primary);
  margin-bottom: var(--spacing-md);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.category-grid {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.skill-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 160px;
  height: 160px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
}

.skill-badge::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 0%, rgba(74, 158, 255, 0.06), transparent 70%);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.skill-badge:hover {
  border-color: var(--border-hover);
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  background: var(--bg-card-hover);
}

.skill-badge:hover::before {
  opacity: 1;
}

.skill-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: var(--radius-md);
  background: rgba(74, 158, 255, 0.06);
  transition: all var(--transition-base);
}

.skill-badge:hover .skill-icon-wrapper {
  background: rgba(74, 158, 255, 0.12);
  transform: scale(1.08);
}

.skill-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
  pointer-events: none;
  transition: filter var(--transition-base);
}

.skill-badge:hover .skill-icon {
  filter: drop-shadow(0 0 6px rgba(74, 158, 255, 0.3));
}

.skill-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-secondary);
  transition: color var(--transition-base);
}

.skill-badge:hover .skill-name {
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .section-subtitle {
    font-size: 0.9rem;
  }

  .category-label {
    font-size: 0.75rem;
  }

  .skill-badge {
    width: 135px;
    height: 135px;
  }

  .skill-icon-wrapper {
    width: 54px;
    height: 54px;
  }

  .skill-icon {
    width: 34px;
    height: 34px;
  }

  .skill-name {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.5rem;
  }

  .category-grid {
    gap: 0.75rem;
  }

  .skill-badge {
    width: 110px;
    height: 110px;
    gap: 0.6rem;
    border-radius: var(--radius-lg);
  }

  .skill-icon-wrapper {
    width: 44px;
    height: 44px;
  }

  .skill-icon {
    width: 28px;
    height: 28px;
  }

  .skill-name {
    font-size: 0.7rem;
  }
}
</style>
