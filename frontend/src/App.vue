<script setup>
</script>

<template>
  <RouterView />
</template>

<style>
:root {
  /* Dark Navy Theme Colors — refined palette */
  --bg-primary: #0b1a2e;
  --bg-secondary: #0f2035;
  --bg-card: #152a45;
  --bg-card-hover: #1a3250;
  --text-primary: #edf0f5;
  --text-secondary: #a8b4c4;
  --text-muted: #7b8ba4;
  --accent-primary: #4a9eff;
  --accent-primary-hover: #6db5ff;
  --accent-secondary: #5b8def;
  --border-color: rgba(74, 158, 255, 0.1);
  --border-hover: rgba(74, 158, 255, 0.22);
  --shadow-sm: 0 1px 4px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(74, 158, 255, 0.04);
  --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(74, 158, 255, 0.06);
  --shadow-lg: 0 8px 40px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(74, 158, 255, 0.08);
  --blur-bg: rgba(15, 32, 53, 0.82);
  --error: #ff6b6b;
  --success: #51cf66;

  /* Spacing System */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;
  --spacing-2xl: 4rem;

  /* Border Radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.625rem;
  --radius-lg: 0.875rem;
  --radius-xl: 1.125rem;

  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 400ms cubic-bezier(0.4, 0, 0.2, 1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
  sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  scroll-behavior: smooth;
  letter-spacing: -0.01em;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
  background: var(--bg-primary);
  position: relative;
}

/* Subtle noise/grain texture via radial gradient */
#app::before {
  content: '';
  position: fixed;
  inset: 0;
  background:
      radial-gradient(ellipse 80% 60% at 20% 0%, rgba(74, 158, 255, 0.04), transparent 60%),
      radial-gradient(ellipse 60% 50% at 80% 100%, rgba(91, 141, 239, 0.03), transparent 60%);
  pointer-events: none;
  z-index: 0;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-primary);
}

::-webkit-scrollbar-thumb {
  background: rgba(74, 158, 255, 0.18);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(74, 158, 255, 0.3);
}

/* Focus styles for accessibility */
*:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Selection */
::selection {
  background: rgba(74, 158, 255, 0.25);
  color: var(--text-primary);
}
</style>

<style scoped></style>
