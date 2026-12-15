import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const repositoryRoot = resolve(import.meta.dirname, '..');

const readSource = (relativePath) =>
	readFileSync(resolve(repositoryRoot, relativePath), 'utf8');

test('keeps Spanish at root and English under /en', () => {
	const nuxtSource = readSource('nuxt.config.ts');
	const contentSource = readSource('content.config.ts');
	const pageSource = readSource('app/pages/[...slug].vue');
	const articleSource = readSource('app/pages/articles/[...slug].vue');

	assert.match(nuxtSource, /strategy: 'prefix_except_default'/u);
	const prerenderRoutes = nuxtSource.match(/routes: \[([^\]]+)\]/u)?.[1];
	assert.ok(prerenderRoutes);
	assert.match(prerenderRoutes, /'\/'/u);
	assert.match(prerenderRoutes, /'\/en'/u);
	assert.match(
		nuxtSource,
		/prerender: process\.env\.NODE_ENV === 'production'/u,
	);
	assert.match(contentSource, /content_es:[\s\S]*?prefix: ''/u);
	assert.match(contentSource, /articles_es:[\s\S]*?prefix: '\/articles'/u);
	assert.match(pageSource, /const path = computed\(\(\) => route\.path\)/u);
	assert.match(articleSource, /const path = computed\(\(\) => route\.path\)/u);
	assert.doesNotMatch(pageSource, /joinURL\(locale\.value/u);
	assert.doesNotMatch(articleSource, /joinURL\(locale\.value/u);
});

test('redirects legacy Spanish URLs to unprefixed routes', () => {
	const middlewarePath = 'app/middleware/legacy-es-redirect.global.ts';

	assert.equal(existsSync(resolve(repositoryRoot, middlewarePath)), true);
	const middlewareSource = readSource(middlewarePath);

	assert.match(middlewareSource, /defineNuxtRouteMiddleware/u);
	assert.match(middlewareSource, /\/es/u);
	assert.match(middlewareSource, /redirectCode: 301/u);
	assert.match(middlewareSource, /fullPath/u);
});

test('shows Vercel Deploy only on local hosts using the Mindscape main branch', () => {
	const ctaSource = readSource('app/components/home/CTA.vue');
	const readmeSource = readSource('README.md');

	assert.match(ctaSource, /useRequestURL\(\)/u);
	assert.match(ctaSource, /localhost/u);
	assert.match(ctaSource, /v-if="isLocalEnvironment"/u);
	assert.match(ctaSource, /OneCode182%2FMindscape%2Ftree%2Fmain/u);
	assert.doesNotMatch(ctaSource, /HugoRCD%2Fcanvas/u);
	assert.match(readmeSource, /OneCode182%2FMindscape%2Ftree%2Fmain/u);
});

test('delays touch navigation while preserving desktop navigation', () => {
	const composablePath = 'app/composables/useTouchHoverNavigation.ts';
	const composableSource = readSource(composablePath);

	assert.equal(existsSync(resolve(repositoryRoot, composablePath)), true);
	assert.match(
		composableSource,
		/useMediaQuery\('\(hover: none\), \(pointer: coarse\)'\)/u,
	);
	assert.match(composableSource, /options\.delay \?\? 1000/u);
	assert.match(composableSource, /event\.preventDefault\(\)/u);
	assert.match(composableSource, /router\.push/u);
	assert.match(composableSource, /window\.location\.assign/u);
	assert.match(composableSource, /onBeforeUnmount/u);
});

test('wires touch hover navigation into interactive portfolio targets', () => {
	for (const file of [
		'app/components/home/SocialLink.vue',
		'app/components/home/CTA.vue',
		'app/components/MeetingButton.vue',
		'app/components/layout/Navbar.vue',
		'app/components/project/List.vue',
		'app/components/project/Card.vue',
		'app/components/ArticleCard.vue',
		'app/pages/articles/[...slug].vue',
	]) {
		const source = readSource(file);
		assert.match(source, /useTouchHoverNavigation/u);
		assert.match(source, /handleClick/u);
	}
});
