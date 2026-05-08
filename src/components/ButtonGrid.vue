<script setup lang="ts">
import CalcButton from './CalcButton.vue'

const buttons = [
  { label: 'C', type: 'function' },
  { label: '+/-', type: 'function' },
  { label: '%', type: 'function' },
  { label: '÷', type: 'operator' },
  { label: '7', type: 'number' },
  { label: '8', type: 'number' },
  { label: '9', type: 'number' },
  { label: '×', type: 'operator' },
  { label: '4', type: 'number' },
  { label: '5', type: 'number' },
  { label: '6', type: 'number' },
  { label: '-', type: 'operator' },
  { label: '1', type: 'number' },
  { label: '2', type: 'number' },
  { label: '3', type: 'number' },
  { label: '+', type: 'operator' },
  { label: '0', type: 'number' },
  { label: '.', type: 'number' },
  { label: '=', type: 'equals' },
]
</script>

<template>
  <div class="button-grid">
    <CalcButton
      v-for="(btn, index) in buttons"
      :key="index"
      :label="btn.label"
      :type="btn.type"
      :class="{ 'calc-button--zero': btn.label === '0' }"
    />
  </div>
</template>

<style lang="scss" scoped>
.button-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.calc-button--zero {
  grid-column: span 2;
  width: 160px;
}
</style>