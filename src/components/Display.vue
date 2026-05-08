<script setup lang="ts">
</script>

<template>
  <div class="display">
    <div class="display-value">0</div>
  </div>
</template>

<style lang="scss" scoped>
.display {
  padding: 24px 16px;
  background-color: #2d2d2d;
  text-align: right;
}

.display-value {
  font-size: 48px;
  font-weight: 300;
  color: #ffffff;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>