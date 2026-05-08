<script setup lang="ts">
defineProps<{
  label: string
  type?: 'number' | 'operator' | 'function' | 'equals'
}>()

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    class="calc-button"
    :class="[`calc-button--${type || 'number'}`]"
    @click="emit('click')"
  >
    <span class="calc-button__label">{{ label }}</span>
  </button>
</template>

<style lang="scss" scoped>
.calc-button {
  width: 64px;
  height: 48px;
  border: none;
  outline: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  color: var(--text-color);
  font-family: var(--font-family);
  border-radius: var(--btn-radius);
  transition: all 0.1s ease;

  &:active {
    transform: scale(0.95);
  }

  &--number {
    background-color: var(--btn-number-bg);

    &:hover {
      background-color: var(--btn-number-hover);
    }
  }

  &--operator {
    background-color: var(--btn-operator-bg);

    &:hover {
      background-color: var(--btn-operator-hover);
    }
  }

  &--function {
    background-color: var(--btn-function-bg);
    font-size: 14px;

    &:hover {
      background-color: var(--btn-operator-hover);
    }
  }

  &--equals {
    background-color: var(--btn-equals-bg);
    color: #ffffff;

    &:hover {
      background-color: var(--btn-equals-hover);
    }
  }
}
</style>