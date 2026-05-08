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
  { label: 'MC', action: () => {}, type: 'function' },
  { label: 'MR', action: () => {}, type: 'function' },
  { label: 'M+', action: () => {}, type: 'function' },
  { label: 'M-', action: () => {}, type: 'function' },
  { label: 'MS', action: () => {}, type: 'function' },
  { label: 'Mv', action: () => {}, type: 'function' }
]

const advancedButtons = [
  { label: '%', action: () => props.calculator.inputPercent(), type: 'function' },
  { label: '√', action: () => props.calculator.inputSquareRoot(), type: 'function' },
  { label: 'x²', action: () => props.calculator.inputSquare(), type: 'function' },
  { label: '¹/x', action: () => props.calculator.inputReciprocal(), type: 'function' },
  { label: 'CE', action: () => props.calculator.clearEntry(), type: 'function' },
  { label: 'C', action: () => props.calculator.clearAll(), type: 'function' }
]

const row3Buttons = [
  { label: '7', action: () => props.calculator.inputDigit('7'), type: 'number' },
  { label: '8', action: () => props.calculator.inputDigit('8'), type: 'number' },
  { label: '9', action: () => props.calculator.inputDigit('9'), type: 'number' },
  { label: '÷', action: () => props.calculator.inputOperator('÷'), type: 'operator' },
  { label: '←', action: () => props.calculator.backspace(), type: 'function' },
  { label: '+/-', action: () => props.calculator.toggleSign(), type: 'function' }
]

const row4Buttons = [
  { label: '4', action: () => props.calculator.inputDigit('4'), type: 'number' },
  { label: '5', action: () => props.calculator.inputDigit('5'), type: 'number' },
  { label: '6', action: () => props.calculator.inputDigit('6'), type: 'number' },
  { label: '×', action: () => props.calculator.inputOperator('×'), type: 'operator' },
  { label: '(', action: () => {}, type: 'function' },
  { label: ')', action: () => {}, type: 'function' }
]

const row5Buttons = [
  { label: '1', action: () => props.calculator.inputDigit('1'), type: 'number' },
  { label: '2', action: () => props.calculator.inputDigit('2'), type: 'number' },
  { label: '3', action: () => props.calculator.inputDigit('3'), type: 'number' },
  { label: '-', action: () => props.calculator.inputOperator('-'), type: 'operator' },
  { label: '.', action: () => props.calculator.inputDecimal(), type: 'number' },
  { label: 'Exp', action: () => {}, type: 'function' }
]

const row6Buttons = [
  { label: '±', action: () => props.calculator.toggleSign(), type: 'function' },
  { label: '0', action: () => props.calculator.inputDigit('0'), type: 'number' },
  { label: '.', action: () => props.calculator.inputDecimal(), type: 'number' },
  { label: '+', action: () => props.calculator.inputOperator('+'), type: 'operator' },
  { label: '=', action: () => props.calculator.performCalculation(), type: 'equals' }
]
</script>

<template>
  <div class="button-grid">
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in memoryButtons"
        :key="'memory-' + index"
        :label="btn.label"
        :type="btn.type"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in advancedButtons"
        :key="'advanced-' + index"
        :label="btn.label"
        :type="btn.type"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row3Buttons"
        :key="'row3-' + index"
        :label="btn.label"
        :type="btn.type"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row4Buttons"
        :key="'row4-' + index"
        :label="btn.label"
        :type="btn.type"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row5Buttons"
        :key="'row5-' + index"
        :label="btn.label"
        :type="btn.type"
        @click="btn.action"
      />
    </div>
    <div class="button-row">
      <CalcButton
        v-for="(btn, index) in row6Buttons"
        :key="'row6-' + index"
        :label="btn.label"
        :type="btn.type"
        @click="btn.action"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.button-grid {
  display: flex;
  flex-direction: column;
  gap: var(--btn-gap);
  padding: 8px;
}

.button-row {
  display: flex;
  gap: var(--btn-gap);
}
</style>