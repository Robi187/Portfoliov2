<script setup>
const skills = ["HTML", "CSS", "JavaScript", "Vue", "Node.js"];
</script>

<template>
  <section>
    <div>
      <h2>Skills</h2>
      <p>Technologies I use regularly</p>
    </div>

    <div>
      <p>TECH STACK</p>
    </div>

    <div>
      <button v-for="s in skills" :key="s" type="button">
        {{ s }}
      </button>
    </div>
  </section>
</template>

<style scoped>

</style>