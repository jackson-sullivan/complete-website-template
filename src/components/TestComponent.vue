<template>
  <div>
    <!-- Test global rules -->
    <div v-for="item in items">
      {{ item }}
    </div>
    
    <button @click="() => doSomething()">Click me</button>
    
    <img src="image.jpg">
    
    <div style="color: red;">Red text</div>
  </div>
</template>

<script setup>
// Test TypeScript rules
const items = ['one', 'two', 'three']

function doSomething(data) {
  console.log(data)
}

function getValue() {
  return 'value'
}
</script>

<style>
.test {
  color: red;
}
</style>
