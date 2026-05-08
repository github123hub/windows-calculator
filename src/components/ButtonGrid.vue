<script setup lang="ts">
import CalcButton from './CalcButton.vue'

const memoryButtons = ['MC', 'MR', 'M+', 'M-', 'MS', 'Mv']
const advancedButtons = ['%', '√', 'x²', '¹/x', 'CE', 'C']
const row3Buttons = ['7', '8', '9', '÷', '←', '+/-']
const row4Buttons = ['4', '5', '6', '×', '(', ')']
const row5Buttons = ['1', '2', '3', '-', '.', 'Exp']
const row6Buttons = ['±', '0', '.', '+', '=']
</script>

<template>
  <div class="button-grid">
    <div class="button-row">
      <CalcButton
        v-for="(label, index) in memoryButtons"
        :key="'memory-' + index"
        :label="label"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(label, index) in advancedButtons"
        :key="'advanced-' + index"
        :label="label"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(label, index) in row3Buttons"
        :key="'row3-' + index"
        :label="label"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(label, index) in row4Buttons"
        :key="'row4-' + index"
        :label="label"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(label, index) in row5Buttons"
        :key="'row5-' + index"
        :label="label"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(label, index) in row6Buttons"
        :key="'row6-' + index"
        :label="label"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.button-grid {
  display: flex;
  flex-direction: column;
}

.button-row {
  display: flex;
}
</style>