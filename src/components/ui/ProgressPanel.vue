<script setup lang="ts">
import ProgressButton from './buttons/ProgressButton.vue';
import CloverIcon from '@/assets/icons/clover.svg';
</script>

<template>
  <div class="progress-panel">
    <div class="panel-info">
      <span class="scene-name">Sunflower</span>
      <div class="generator">
        <div class="income-wrapper">
          <span class="income-icon">🪙</span>
          <span class="income">+2</span>
        </div>
        <span>⭐⭐⭐⭐⭐</span>
        <div class="time-wrapper">
          <span class="time-icon">⏳</span>
          <span class="time">10s</span>
        </div>
      </div>
      <div class="bar-wrapper">
        <progress class="progress-bar" value="70" max="100"></progress>
        <div class="clover-icon"><CloverIcon /></div>
      </div>
    </div>
    <ProgressButton />
  </div>
</template>

<style scoped>
.progress-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: fit-content;
  height: fit-content;
  background-color: var(--light-surface);
  box-shadow:
    inset 0 2px 0 #edeebf59,
    inset 0 2px 0 rgba(65, 64, 64, 0.2),
    0 1px 2px rgba(94, 93, 93, 0.4);
  padding: 8px;
  text-align: center;
  border: 1px solid rgb(228, 221, 221);
  border-radius: 10px;
}

.panel-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
}

.scene-name {
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-bold);
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.generator {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  font-size: var(--font-size-xsmall);
}

.bar-wrapper {
  position: relative;
}

.progress-bar {
  font-size: var(--font-size-xsmall);
}

.clover-icon {
  position: absolute;
  right: -15px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
}

.income-wrapper,
.time-wrapper {
  display: flex;
  align-items: center;
  gap: 0.1rem;
}

.income,
.time {
  font-size: var(--font-size-xsmall);
}
</style>
