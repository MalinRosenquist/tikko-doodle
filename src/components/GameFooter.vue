<script setup lang="ts">
import ArrowUpIcon from '@/assets/icons/arrow-up.svg';
import BaseButton from './ui/buttons/BaseButton.vue';
import ProgressPanel from './ui/progress-panel/ProgressPanel.vue';
</script>

<template>
  <footer class="game-footer">
    <BaseButton variant="menu" iconOnly :ariaLabel="'icon'">
      <ArrowUpIcon />
    </BaseButton>

    <ProgressPanel />

    <BaseButton variant="menu" iconOnly :ariaLabel="'icon'">
      <ArrowUpIcon />
    </BaseButton>
  </footer>
</template>

<style scoped>
.game-footer {
  position: relative;
   background: linear-gradient(to bottom, var(--grass-green), var(--grass-green-dark));;
  padding: 10px;
  text-align: center;
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
}
</style>
