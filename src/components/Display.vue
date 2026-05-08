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
  background-color: var(--display-bg);
  padding: 8px;
  padding-right: 12px;
  text-align: right;
  min-height: 80px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  margin: 8px 8px 0 8px;
  border-bottom: 1px solid var(--border-color);
}

.display-expression {
  font-size: 14px;
  color: #666666;
  min-height: 20px;
  font-family: var(--font-family);
}

.display-value {
  font-size: 36px;
  font-family: var(--font-family);
  font-feature-settings: "tnum";
}
</style>