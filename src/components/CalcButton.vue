<script setup lang="ts">
defineProps<{
  label: string
}>()

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button class="calc-button" @click="emit('click')">
    <span class="calc-button__label">{{ label }}</span>
  </button>
</template>

<style lang="scss" scoped>
.calc-button {
  width: 48px;
  height: 36px;
  margin: 2px;
  border: none;
  outline: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  background-color: #e8e8e8;
  color: #000000;
  transition: background-color 0.15s ease;

  &:active {
    background-color: #d0d0d0;
  }
}
</style>