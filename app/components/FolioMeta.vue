<script setup lang="ts">
useScript(
	{
		src: 'https://analytics.hrcd.fr/js/script.js',
		'data-domain': 'canvas.hrcd.fr',
	},
	{ bundle: false },
);

type MetaPage = {
	title?: string;
	name?: string;
	description?: string;
	summary?: string;
};

const props = defineProps<{
	page: MetaPage;
	isWriting: boolean;
}>();

const route = useRoute();
const { link, seo, profile } = useAppConfig();

const pageSEO = computed(() => ({
	title: props.isWriting
		? props.page.title || props.page.name
		: props.page.title || props.page.name || seo.title,
	description: props.isWriting
		? props.page.description || props.page.summary
		: props.page.description || props.page.summary || seo.description,
}));

const getTitleTemplate = (title: string | undefined) => {
	if (route.path === '/') return title || `${seo.title}`;
	if (props.isWriting) return title ?? null;
	return `${title} | ${seo.title}`;
};

useSeoMeta({
	ogSiteName: seo.title,
	ogTitle: () => pageSEO.value.title,
	ogDescription: () => pageSEO.value.description,
	ogType: () => (props.isWriting ? 'article' : 'website'),
	ogUrl: seo.url,
	author: profile.name,
	title: () => pageSEO.value.title,
	description: () => pageSEO.value.description,
	twitterTitle: () => pageSEO.value.title,
	twitterDescription: () => pageSEO.value.description,
	twitterCard: 'summary_large_image',
	ogImage: 'https://canvas.hrcd.fr/og.png',
	ogImageType: 'image/png',
	ogImageWidth: 1200,
	ogImageHeight: 630,
	ogImageAlt: 'Home image',
	twitterImage: 'https://canvas.hrcd.fr/og.png',
	twitterImageAlt: 'Home image',
});

useHead({
	title: () => pageSEO.value.title,
	titleTemplate: getTitleTemplate,
	meta: [
		{ name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
		{ name: 'charset', content: 'utf-8' },
		{ name: 'robots', content: 'index, follow' },
		{ name: 'color-scheme', content: 'light dark' },
	],
	link,
});
</script>

<template>
  <slot />
</template>
