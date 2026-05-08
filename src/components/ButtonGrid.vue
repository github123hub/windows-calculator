<script setup lang="ts">
import CalcButton from './CalcButton.vue'

const memoryButtons = ['MC', 'MR', 'M+', 'M-', 'MS', 'Mv']
const advancedButtons = ['%', '√', 'x²', '¹/x', 'CE', 'C']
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