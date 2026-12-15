import type { InjectionKey, Ref } from 'vue';

export const gridContextKey: InjectionKey<{
	size: number;
	offsetX: number;
	offsetY: number;
}> = Symbol('grid-context');

export const navContextKey: InjectionKey<{
	activeItem: { index: number; size: number; position: number };
	isMounted: Ref<boolean>;
	isReady: Ref<boolean>;
	isFluid: boolean;
	isVertical: boolean;
	setActiveItem: (index: number, size: number, position: number) => void;
	setMounted: () => void;
}> = Symbol('nav-context');

export const navPeersKey: InjectionKey<Ref<Element[]>> = Symbol('nav-peers');
