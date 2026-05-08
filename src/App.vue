<script setup lang="ts">
import Display from './components/Display.vue'
import ButtonGrid from './components/ButtonGrid.vue'
</script>

<template>
  <div id="calculator">
    <Display :value="'0'" />
    <ButtonGrid />
  </div>
</template>

<style lang="scss" scoped>
#calculator {
  width: 320px;
  height: 500px;
  background-color: #f0f0f0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
}
</style>