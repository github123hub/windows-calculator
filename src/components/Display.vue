<script setup lang="ts">
defineProps<{
  value: string
}>()
</script>

<template>
  <div class="display">
    <div class="display-value">{{ value }}</div>
  </div>
</template>

<style lang="scss" scoped>
.display {
  background-color: #ffffff;
  padding: 10px;
  text-align: right;
}

.display-value {
  font-size: 28px;
  font-family: 'Consolas', 'Monaco', monospace;
}
</style>