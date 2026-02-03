<script setup>
import {computed, reactive, ref} from "vue";
import useVuelidate from '@vuelidate/core'
import { required, email} from '@vuelidate/validators'


const form = reactive({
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

function send() {
  console.log(form.name, form.email, form.message);
}
</script>

<template>
  <div>
    <h2>Contact</h2>
    <p>Feel free to reach out.</p>

    <div>
      <label for="name">Name</label>
      <input
          id="name"
          v-model="form.name"
          @input="v$.name.$touch()"
      />
      <p v-if="v$.name.$error">Firstname is required</p>
    </div>

    <div>
      <label for="email">Email</label>
      <input
          id="email"
          v-model="form.email"
          @input="v$.email.$touch()"
      />
      <p v-if="v$.email.$error">Email is required</p>
    </div>

    <div>
      <label for="message">Message</label>
      <input
          id="message"
          v-model="form.message"
          @input="v$.message.$touch()"
      />
      <p v-if="v$.message.$error">Write a Message</p>
    </div>

    <button :disabled="v$.$invalid" @click="send">Send message</button>
  </div>
</template>


<style scoped>

</style>