<script setup lang="ts">
import ProgressButton from '../buttons/ProgressButton.vue';
import StageStars from './StageStars.vue';
import { useGameStore } from '@/game/game';
import SubStepBar from './SubStepBar.vue';
import AutoClickerStatus from './AutoClickerStatus.vue';
import ClickIncome from './ClickIncome.vue';

const gameStore = useGameStore();

const autoClickerIsActive = false;
</script>

<template>
  <div data-testid="progress-panel" class="progress-panel">
    <div class="panel-info">
      <span class="scene-name">Sunflower</span>
      <div class="generator">
        <!-- <div class="income-wrapper">
          <span class="income-icon"><CoinIcon /></span>
          <span class="income">+{{ gameStore.incomePerClick }}</span>
        </div> -->
        <ClickIncome :incomePerClick="gameStore.incomePerClick" />
        <StageStars :total="gameStore.totalStages" :completed="gameStore.completedStages" />
        <AutoClickerStatus :autoClickerIsActive="autoClickerIsActive" />
      </div>
      <SubStepBar
        :value="gameStore.purchasedSubSteps"
        :max="gameStore.maxSubStepsForCurrentStage"
      />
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
</style>
