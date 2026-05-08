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
  width: 340px;
  background-color: var(--bg-primary);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  margin: 40px auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-family: var(--font-family);
}
</style>