<script setup lang="ts">
import { useCalculator } from './composables/useCalculator'
import Display from './components/Display.vue'
import ButtonGrid from './components/ButtonGrid.vue'

const calculator = useCalculator()
</script>

<template>
  <div id="calculator">
    <Display
      :value="calculator.displayValue.value"
      :expression="calculator.expression.value"
    />
    <ButtonGrid :calculator="calculator" />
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