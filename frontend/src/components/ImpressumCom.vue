<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();

</script>

<template>
  <footer class="impressum-section">
    <div class="impressum-footer">
      <p class="impressum-copy">&copy; {{ new Date().getFullYear() }} Robin Choukér - choukerrobin@gmail.com</p>
    </div>
  </footer>
</template>

<style scoped>
.impressum-section {
  max-width: 1400px;
  margin: 0 auto;
}

.impressum-footer {
  padding: var(--spacing-md) var(--spacing-lg);
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.impressum-copy {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}

@media (max-width: 480px) {
  .impressum-footer {
    padding: var(--spacing-sm) var(--spacing-sm);
  }

  .impressum-copy {
    font-size: 0.78rem;
  }
}
</style>
