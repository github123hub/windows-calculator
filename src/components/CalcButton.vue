<script setup lang="ts">
defineProps<{
  label: string
  type?: 'number' | 'operator' | 'function' | 'equals'
}>()
</script>

<template>
  <button
    class="calc-button"
    :class="[`calc-button--${type || 'number'}`]"
  >
    <span class="calc-button__label">{{ label }}</span>
  </button>
</template>

<style lang="scss" scoped>
.calc-button {
  width: 80px;
  height: 64px;
  border: none;
  outline: none;
  cursor: pointer;
  font-size: 24px;
  font-weight: 500;
  transition: background-color 0.15s ease;

  &:active {
    transform: scale(0.98);
  }

  &--number {
    background-color: #3c3c3c;
    color: #ffffff;

    &:hover {
      background-color: #4c4c4c;
    }
  }

  &--function {
    background-color: #6b6b6b;
    color: #ffffff;

    &:hover {
      background-color: #7b7b7b;
    }
  }

  &--operator {
    background-color: #ff9f0a;
    color: #ffffff;

    &:hover {
      background-color: #ffa92a;
    }
  }

  &--equals {
    background-color: #ff9f0a;
    color: #ffffff;

    &:hover {
      background-color: #ffa92a;
    }
  }
}
</style>