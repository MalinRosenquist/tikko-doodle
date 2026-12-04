<script setup lang="ts">
import { useGameStore } from '@/game/game';
import { computed } from 'vue';

const store = useGameStore();

const entityImageSrc = computed(() => {
  return `/images/entities/${store.currentScene}/${store.currentScene}-stage-${store.currentStage + 1}.svg`;
});

const formattedAltText = computed(() => {
  return store.currentScene.charAt(0).toUpperCase() + store.currentScene.slice(1);
});
</script>

<template>
  <button data-testid="entity-button" class="game-entity" @click="store.earnCoins()">
    <img class="entity-image" :src="entityImageSrc" :alt="formattedAltText" />
  </button>
</template>

<style scoped>
.game-entity {
  position: absolute;
  inset: 0;
  background: none;
  border: none;
}

.entity-image {
  position: absolute;
  left: 50%;
  top: 66%;
  transform: translate(-50%, -100%);
  pointer-events: none;
  filter: drop-shadow(0 4px 3px rgba(0, 0, 0, 0.35));
}
</style>
