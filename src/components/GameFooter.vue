<script setup lang="ts">
import ArrowUpIcon from '@/assets/icons/arrow-up.svg';
import BaseButton from './ui/buttons/BaseButton.vue';
import ProgressPanel from './ui/ProgressPanel.vue';
</script>

<template>
  <footer class="game-footer">
    <div class="button-container">
      <BaseButton variant="menu" iconOnly :ariaLabel="'icon'">
        <ArrowUpIcon />
      </BaseButton>
    </div>
    <div>
      <ProgressPanel />
    </div>
    <div class="button-container">
      <BaseButton variant="menu" iconOnly :ariaLabel="'icon'">
        <ArrowUpIcon />
      </BaseButton>
    </div>
  </footer>
</template>

<style scoped>
.game-footer {
  position: relative;
  background-color: var(--grass-green);
  padding: 10px;
  text-align: center;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.button-container {
  display: flex;
  align-self: flex-end;
  padding-bottom: 8px;
}
</style>
