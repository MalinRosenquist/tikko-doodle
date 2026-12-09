<script setup lang="ts">
import CoinIcon from '@/assets/icons/coin.svg';
import { formatNumber } from '@/game/formatNumber';

defineProps<{
  incomePerClick: number;
}>();
</script>

<template>
  <div class="income-wrapper">
    <span class="income-icon"><CoinIcon /></span>
    <span class="income">+{{ formatNumber(incomePerClick) }}</span>
  </div>
</template>

<style scoped>
.income-wrapper {
  display: flex;
  align-items: center;
  gap: 0.1rem;
}

.income {
  font-size: var(--font-size-xsmall);
  font-weight: var(--font-weight-semibold);
}

.income-icon {
  width: 15px;
  height: 15px;
}
</style>
