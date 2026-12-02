<script setup lang="ts">
import GameEntity from './GameEntity.vue';
</script>

<template>
  <main class="game-scene">
    <div class="stage">
      <GameEntity />
    </div>
  </main>
</template>

<style scoped>
.game-scene {
  position: relative;
  flex: 1;
  overflow: hidden;
  container-type: size;
}

.stage {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: max(100cqw, 100cqh);
  aspect-ratio: 1 / 1;
  background-image: url('/images/backgrounds/scene-3.svg');
  background-size: 100% 100%;
}
</style>
