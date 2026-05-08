<script setup lang="ts">
defineProps<{
  value: string
  expression?: string
}>()
</script>

<template>
  <div class="display">
    <div v-if="expression" class="display-expression">{{ expression }}</div>
    <div class="display-value">{{ value }}</div>
  </div>
</template>

<style lang="scss" scoped>
.display {
  background-color: #ffffff;
  padding: 10px;
  text-align: right;
  min-height: 60px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.display-expression {
  font-size: 14px;
  color: #666666;
  min-height: 20px;
}

.display-value {
  font-size: 28px;
  font-family: 'Consolas', 'Monaco', monospace;
}
</style>