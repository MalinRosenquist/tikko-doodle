<script setup lang="ts">
import ClickHandIcon from '@/assets/icons/click-hand.svg';
import TimeIcon from '@/assets/icons/clock.svg';

defineProps<{
  autoClickerIsActive: boolean;
}>();
</script>

<template>
  <div class="wrapper">
    <span class="icon hand-icon" v-if="!autoClickerIsActive"><ClickHandIcon /></span>
    <span class="icon time-icon" v-if="autoClickerIsActive"><TimeIcon /></span>
    <span class="time" v-if="autoClickerIsActive">10s</span>
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
  align-items: center;
  gap: 0.1rem;
}

.time {
  font-size: var(--font-size-xsmall);
  font-weight: var(--font-weight-semibold);
}

.icon {
  color: var(--grass-green);
  width: 15px;
  height: 15px;
}

.hand-icon svg {
  fill: rgb(231, 214, 214);
  stroke: var(--font-color);
}

.time-icon svg {
  fill: var(--sky-blue);
  stroke: var(--font-color);
}
</style>
