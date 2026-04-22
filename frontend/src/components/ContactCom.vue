<script setup>
import {computed, reactive, ref} from "vue";
import useVuelidate from '@vuelidate/core'
import { required, email} from '@vuelidate/validators'
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const form = reactive({
  name: '',
  email: '',
  message: ''
});

const rules = computed(() => ({
  name: { required },
  email: {required, email},
  message: {required}
}));

const v$ = useVuelidate(rules, form);

async function send() {
  console.log(form.name, form.email, form.message);

  await fetch("http://localhost:3001/api/contact", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(form),
  });
  form.name = '';
  form.email = '';
  form.message = '';
  window.location.reload();
  alert(t("contact.alert"))
}
</script>

<template>
  <div class="contact-section">
    <div class="contact-header">
      <h2 class="section-title">{{t("contact.title")}}</h2>
      <p class="contact-description">{{t("contact.text")}}</p>
    </div>

    <div class="contact-form">
      <div class="form-group">
        <label for="name" class="form-label">Name</label>
        <input
            id="name"
            v-model="form.name"
            @input="v$.name.$touch()"
            class="form-input"
            :class="{ 'form-input-error': v$.name.$error }"
        />
        <p v-if="v$.name.$error" class="form-error">{{t("contact.nameError")}}</p>
      </div>

      <div class="form-group">
        <label for="email" class="form-label">Email</label>
        <input
            id="email"
            v-model="form.email"
            @input="v$.email.$touch()"
            class="form-input"
            :class="{ 'form-input-error': v$.email.$error }"
        />
        <p v-if="v$.email.$error" class="form-error">{{t("contact.emailError")}}</p>
      </div>

      <div class="form-group form-group-full">
        <label for="message" class="form-label">Message</label>
        <input
            id="message"
            v-model="form.message"
            @input="v$.message.$touch()"
            class="form-input"
            :class="{ 'form-input-error': v$.message.$error }"
        />
        <p v-if="v$.message.$error" class="form-error">{{t("contact.messageError")}}</p>
      </div>

      <button :disabled="v$.$invalid" @click="send" class="btn btn-primary btn-submit">
        {{t("contact.send")}}
      </button>
    </div>
  </div>
</template>

<style scoped>
.contact-section {
  max-width: 800px;
  margin: 0 auto;
}

.contact-header {
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  position: relative;
  padding-bottom: var(--spacing-sm);
  display: inline-block;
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

.contact-description {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.contact-form {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-md);
  transition: border-color var(--transition-slow);
}

.contact-form:focus-within {
  border-color: var(--border-hover);
}

.form-group {
  margin-bottom: 0;
}

.form-group-full {
  grid-column: 1 / -1;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 0.35rem;
  letter-spacing: 0.02em;
}

.form-input {
  width: 100%;
  padding: 0.7rem 0.9rem;
  background: var(--bg-secondary);
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.95rem;
  font-family: inherit;
  transition: all var(--transition-base);
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:hover {
  border-color: var(--border-hover);
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  background: var(--bg-card-hover);
  box-shadow: 0 0 0 3px rgba(74, 158, 255, 0.08);
}

.form-input-error {
  border-color: var(--error);
}

.form-input-error:focus {
  border-color: var(--error);
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.08);
}

.form-error {
  margin-top: 0.3rem;
  font-size: 0.8rem;
  color: var(--error);
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.form-error::before {
  content: '⚠';
  font-size: 0.85rem;
}

.btn {
  padding: 0.7rem 1.6rem;
  border: none;
  border-radius: var(--radius-lg);
  font-size: 0.925rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
  letter-spacing: 0.01em;
}

.btn-primary {
  background: var(--accent-primary);
  color: white;
  box-shadow: 0 2px 12px rgba(74, 158, 255, 0.25);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-primary-hover);
  box-shadow: 0 4px 20px rgba(74, 158, 255, 0.35);
  transform: translateY(-1px);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none !important;
}

.btn-submit {
  grid-column: 1 / -1;
  justify-self: center;
  min-width: 200px;
  margin-top: var(--spacing-xs);
}

@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .contact-description {
    font-size: 0.95rem;
  }

  .contact-form {
    padding: var(--spacing-lg) var(--spacing-md);
    grid-template-columns: 1fr;
  }

  .btn-submit {
    width: 100%;
    justify-self: stretch;
    padding: 0.75rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.5rem;
  }

  .contact-form {
    padding: var(--spacing-md) var(--spacing-sm);
    border-radius: var(--radius-lg);
  }

  .form-input {
    padding: 0.65rem 0.75rem;
    font-size: 0.9rem;
  }
}
</style>
