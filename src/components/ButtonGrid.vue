<script setup lang="ts">
import CalcButton from './CalcButton.vue'

const props = defineProps<{
  calculator: {
    displayValue: { value: string }
    expression: { value: string }
    inputDigit: (num: string) => void
    inputDecimal: () => void
    clearAll: () => void
    clearEntry: () => void
    inputOperator: (op: string) => void
    performCalculation: () => void
    inputPercent: () => void
    inputSquareRoot: () => void
    inputSquare: () => void
    inputReciprocal: () => void
    toggleSign: () => void
    backspace: () => void
  }
}>()

const memoryButtons = [
  { label: 'MC', action: () => {} },
  { label: 'MR', action: () => {} },
  { label: 'M+', action: () => {} },
  { label: 'M-', action: () => {} },
  { label: 'MS', action: () => {} },
  { label: 'Mv', action: () => {} }
]

const advancedButtons = [
  { label: '%', action: () => props.calculator.inputPercent() },
  { label: '√', action: () => props.calculator.inputSquareRoot() },
  { label: 'x²', action: () => props.calculator.inputSquare() },
  { label: '¹/x', action: () => props.calculator.inputReciprocal() },
  { label: 'CE', action: () => props.calculator.clearEntry() },
  { label: 'C', action: () => props.calculator.clearAll() }
]

const row3Buttons = [
  { label: '7', action: () => props.calculator.inputDigit('7') },
  { label: '8', action: () => props.calculator.inputDigit('8') },
  { label: '9', action: () => props.calculator.inputDigit('9') },
  { label: '÷', action: () => props.calculator.inputOperator('÷') },
  { label: '←', action: () => props.calculator.backspace() },
  { label: '+/-', action: () => props.calculator.toggleSign() }
]

const row4Buttons = [
  { label: '4', action: () => props.calculator.inputDigit('4') },
  { label: '5', action: () => props.calculator.inputDigit('5') },
  { label: '6', action: () => props.calculator.inputDigit('6') },
  { label: '×', action: () => props.calculator.inputOperator('×') },
  { label: '(', action: () => {} },
  { label: ')', action: () => {} }
]

const row5Buttons = [
  { label: '1', action: () => props.calculator.inputDigit('1') },
  { label: '2', action: () => props.calculator.inputDigit('2') },
  { label: '3', action: () => props.calculator.inputDigit('3') },
  { label: '-', action: () => props.calculator.inputOperator('-') },
  { label: '.', action: () => props.calculator.inputDecimal() },
  { label: 'Exp', action: () => {} }
]

const row6Buttons = [
  { label: '±', action: () => props.calculator.toggleSign() },
  { label: '0', action: () => props.calculator.inputDigit('0') },
  { label: '.', action: () => props.calculator.inputDecimal() },
  { label: '+', action: () => props.calculator.inputOperator('+') },
  { label: '=', action: () => props.calculator.performCalculation() }
]
</script>

<template>
  <div class="button-grid">
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in memoryButtons"
        :key="'memory-' + index"
        :label="btn.label"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in advancedButtons"
        :key="'advanced-' + index"
        :label="btn.label"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row3Buttons"
        :key="'row3-' + index"
        :label="btn.label"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row4Buttons"
        :key="'row4-' + index"
        :label="btn.label"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row5Buttons"
        :key="'row5-' + index"
        :label="btn.label"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row6Buttons"
        :key="'row6-' + index"
        :label="btn.label"
        @click="btn.action"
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