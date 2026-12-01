<script setup lang="ts">
import ArrowUpIcon from '@/assets/icons/arrow-up.svg';
import BaseButton from './ui/buttons/BaseButton.vue';
import ProgressPanel from './ui/ProgressPanel.vue';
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
  background-color: var(--dark-brown);
  padding: 10px;
  text-align: center;
  display: flex;
  justify-content: space-around;
  align-items: center;
}
</style>
