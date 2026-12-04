<script setup lang="ts">
import CloverIcon from '@/assets/icons/clover.svg';

defineProps<{
  value: number;
  max: number;
}>();
</script>

<template>
  <div class="bar-wrapper">
    <progress data-testid="progress-bar" class="progress-bar" :value="value" :max="max"></progress>
    <div class="clover-icon"><CloverIcon /></div>
  </div>
</template>

<style scoped>
.bar-wrapper {
  position: relative;
  padding: 0.4rem 0;
  margin-right: 15px;
  width: 80%;
}

.progress-bar {
  display: block;
  font-size: var(--font-size-xsmall);
  appearance: none;
  border: none;
  width: 100%;
  height: 7px;
  --fil-radius: 5px 0 0 5px;
  --fill-color: #3ca748;
}

.progress-bar::-webkit-progress-bar {
  background-color: rgba(126, 124, 123, 0.18);
}

.progress-bar::-webkit-progress-value {
  background-color: var(--fill-color);
  border-radius: var(--fil-radius);
}

.progress-bar::-moz-progress-bar {
  background-color: var(--fill-color);
  border-radius: var(--fil-radius);
}

.clover-icon {
  position: absolute;
  right: -15px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
}
</style>
