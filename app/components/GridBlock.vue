<script setup lang="ts">
import { gridContextKey } from '~/types/component-contexts';

defineProps({
	row: {
		type: Number,
		required: true,
	},
	column: {
		type: Number,
		required: true,
	},
});

const grid = inject(gridContextKey);
</script>

<template>
  <rect
    v-if="grid"
    stroke-width="0"
    :width="grid.size - 1"
    :height="grid.size - 1"
    :x="column * grid.size + grid.offsetX + 1"
    :y="row * grid.size + grid.offsetY + 1"
  />
</template>
