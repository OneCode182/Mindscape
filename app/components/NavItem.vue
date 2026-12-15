<script setup lang="ts">
import { navContextKey, navPeersKey } from '~/types/component-contexts';

const props = defineProps({
	as: {
		type: String,
		default: 'div',
	},
	active: {
		type: Boolean,
		default: false,
	},
});

const container = ref<HTMLElement | null>(null);
const context = inject(navContextKey);
const peers = inject(navPeersKey);
const index = computed(() =>
	peers && container.value ? peers.value.indexOf(container.value) : -1,
);
const isActive = computed(() => context?.activeItem.index === index.value);

watch(index, () => {
	if (props.active) {
		setActive();
	}

	if (peers && index.value === peers.value.length - 1) {
		context?.setMounted();
	}
});

watch(
	() => context?.isMounted.value,
	() => {
		if (context?.activeItem.index === -1 && index.value === 0) {
			setActive();
		}
	},
);

function setActive() {
	const element = container.value;
	if (!context || !element) return;

	if (context.isVertical) {
		context.setActiveItem(
			index.value,
			element.getBoundingClientRect().height,
			element.offsetTop,
		);
	} else {
		context.setActiveItem(
			index.value,
			element.getBoundingClientRect().width,
			element.offsetLeft,
		);
	}
}
</script>

<template>
  <component
    :is="as"
    ref="container"
  >
    <slot
      :set-active
      :is-active
    />
  </component>
</template>
