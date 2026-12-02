<script setup lang="ts">
import EmptyStarIcon from '@/assets/icons/star-empty.svg';
import FullStarIcon from '@/assets/icons/star-full.svg';

defineProps<{
  total: number;
  completed: number;
}>();

</script>

<template>
  <div class="stage-stars">
    <span v-for="i in total" :key="i" :class="{ 'full-star': i <= completed }">
      <FullStarIcon v-if="i <= completed" />
      <EmptyStarIcon v-else />
    </span>
  </div>
</template>

<style scoped>
.stage-stars {
  display: flex;
  gap: 0.25rem;
}

.stage-stars span {
  width: 1rem;
  height: 1rem;
  color: var(--star-border);
}

.stage-stars .full-star {
  color: var(--sun-yellow);
  
}

.full-star svg {
  width: 100%;
  height: 100%;
  stroke: var(--star-border);
  stroke-width: 0.8;
}

</style>