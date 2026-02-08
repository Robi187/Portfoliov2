<script setup>
import {computed, reactive, ref} from "vue";
import useVuelidate from '@vuelidate/core'
import { required, email} from '@vuelidate/validators'
import { useI18n } from "vue-i18n";
const { t } = useI18n();

let form = reactive({
  name: '',
  email: '',
  message: ''
})

const rules = computed(() => ({
  name: { required },
  email: {required, email},
  message: {required}
}))

const v$ = useVuelidate(rules, form)

async function send() {
  console.log(form.name, form.email, form.message);

  await fetch("http://localhost:3001/api/contact", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(form),
  })
  form = {};
  window.location.reload()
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
  max-width: 900px;
  margin: 0 auto;
}

.contact-header {
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
  position: relative;
  padding-bottom: var(--spacing-sm);
  display: inline-block;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: var(--accent-primary);
  border-radius: 2px;
}

.contact-description {
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

.contact-form {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-lg);
}

.form-group {
  margin-bottom: 0;
}

.form-group-full {
  grid-column: 1 / -1;
}

.form-label {
  display: block;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xs);
}

.form-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 1rem;
  font-family: inherit;
  transition: all var(--transition-base);
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:hover {
  border-color: var(--border-hover);
  background: var(--bg-card);
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  background: var(--bg-card);
  box-shadow: 0 0 0 3px rgba(74, 158, 255, 0.1);
}

.form-input-error {
  border-color: var(--error);
}

.form-input-error:focus {
  border-color: var(--error);
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

.form-error {
  margin-top: var(--spacing-xs);
  font-size: 0.875rem;
  color: var(--error);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.form-error::before {
  content: '⚠';
  font-size: 1rem;
}

.btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  border: none;
  border-radius: var(--radius-lg);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.btn-primary {
  background: var(--accent-primary);
  color: white;
  box-shadow: var(--shadow-md);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-primary-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn-submit {
  grid-column: 1 / -1;
  justify-self: center;
  min-width: 180px;
}

@media (max-width: 768px) {

  .section-title {
    font-size: 2rem;
  }

  .contact-description {
    font-size: 1rem;
  }

  .contact-form {
    padding: var(--spacing-lg);
    grid-template-columns: 1fr;
  }

  .btn-submit {
    width: 100%;
    justify-self: stretch;
  }
}
</style>