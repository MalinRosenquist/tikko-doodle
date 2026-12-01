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

.game-scene::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 25%;
  background: linear-gradient(to bottom, rgb(47 143 53 / 0), var(--grass-green-dark));
  pointer-events: none;
}

.stage {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: max(100cqw, 100cqh);
  aspect-ratio: 1 / 1;
  background-image: url('/images/backgrounds/scene-2.svg');
  background-size: 100% 100%;
}
</style>
