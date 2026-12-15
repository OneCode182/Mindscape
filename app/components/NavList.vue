<script setup lang="ts">
import { navPeersKey } from '~/types/component-contexts';

defineProps({
	as: {
		type: String,
		default: 'div',
	},
});

const container = ref<HTMLElement | null>(null);

const children = ref<Element[]>([]);

onMounted(() => {
	if (container.value) children.value = Array.from(container.value.children);
});

provide(navPeersKey, children);
</script>

<template>
  <component
    :is="as"
    ref="container"
  >
    <slot />
  </component>
</template>
