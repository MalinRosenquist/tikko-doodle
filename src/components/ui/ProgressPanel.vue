<script setup lang="ts">
import ProgressButton from './buttons/ProgressButton.vue';
import CloverIcon from '@/assets/icons/clover.svg';
import CoinIcon from '@/assets/icons/coin.svg';
import StageStars from './progress-panel/StageStars.vue';
import TimeIcon from '@/assets/icons/clock.svg';
import { useGameStore } from '@/game/game';

const gameStore = useGameStore();
</script>

<template>
  <div data-testid="progress-panel" class="progress-panel">
    <div class="panel-info">
      <span class="scene-name">Sunflower</span>
      <div class="generator">
        <div class="income-wrapper">
          <span class="income-icon"><CoinIcon /></span>
          <span class="income">+{{ gameStore.incomePerClick }}</span>
        </div>
        <StageStars :total="gameStore.totalStages" :completed="gameStore.completedStages" />
        <div class="time-wrapper">
          <span class="time-icon"><TimeIcon /></span>
          <span class="time">10s</span>
        </div>
      </div>
      <div class="bar-wrapper">
        <progress
          data-testid="progress-bar"
          class="progress-bar"
          :value="gameStore.purchasedSubSteps"
          :max="gameStore.maxSubStepsForCurrentStage"
        ></progress>
        <div class="clover-icon"><CloverIcon /></div>
      </div>
    </div>
    <ProgressButton />
  </div>
</template>

<style scoped>
.progress-panel {
  margin-top: -100%;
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
  gap: 0.4rem;
  width: 100%;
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

.time-icon {
  color: var(--font-color);
}

.time-icon,
.income-icon {
  width: 15px;
  height: 15px;
}
</style>
