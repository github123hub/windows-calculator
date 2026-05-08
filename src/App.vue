<script setup lang="ts">
import Display from './components/Display.vue'
import ButtonGrid from './components/ButtonGrid.vue'
</script>

<template>
  <div class="calculator">
    <Display />
    <ButtonGrid />
  </div>
</template>

<style lang="scss" scoped>
.calculator {
  width: 320px;
  background-color: #1c1c1c;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}
</style>