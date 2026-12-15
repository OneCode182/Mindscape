<script lang="ts" setup>
import type { Collections } from '@nuxt/content';

defineOptions({ name: 'ArticleDetailPage' });

const route = useRoute();
const { locale, t, localeProperties } = useI18n();
const { activeKey, handleClick, handlePointerDown } = useTouchHoverNavigation();

const path = computed(() => route.path);
const collection = computed(
	() => `articles_${locale.value}` as keyof Collections,
);

const { data: page } = await useAsyncData(
	path.value,
	async () =>
		(await queryCollection(collection.value).path(path.value).first()) as
			| Collections['articles_en']
			| Collections['articles_es'],
);

if (!page.value)
	throw createError({ statusCode: 404, statusMessage: 'Page not found' });

const { copy } = useClipboard();

function copyArticleLink() {
	copy(`${window.location.origin}${route.fullPath}`);
	toast.success(t('global.article_link_copied'));
}

defineShortcuts({
	meta_k: {
		usingInput: true,
		handler: () => {
			copy(`${window.location.origin}${route.fullPath}`);
			toast.success(t('global.article_link_copied'));
		},
	},
});
</script>

<template>
  <div v-if="page">
    <FolioMeta
      :page
      :is-writing="route.path.includes('/articles/')"
    />
    <NuxtLinkLocale
      to="/writing"
      class="mx-auto my-8 flex min-w-0 cursor-pointer items-center gap-2 px-4 text-muted transition-colors duration-200 hover:text-primary sm:max-w-2xl md:max-w-3xl lg:max-w-4xl"
      :class="{ 'text-primary': activeKey === 'article-back' }"
      @click="handleClick($event, 'article-back')"
      @pointerdown="handlePointerDown($event, 'article-back')"
    >
      <UIcon
        name="heroicons:arrow-left"
        class="size-4"
      />
      <span class="text-sm font-extralight">
        {{ $t("navigation.writing") }}
      </span>
    </NuxtLinkLocale>
    <article class="writing mx-auto px-4 sm:max-w-2xl md:max-w-3xl lg:max-w-4xl">
      <h1 class="break-words text-2xl font-bold">
        {{ page?.title }}
      </h1>
      <div class="info-section mt-1 flex flex-col gap-2 sm:flex-row sm:gap-4">
        <p>{{ page?.date }}</p>
        <p class="hidden sm:block">
          |
        </p>
        <p>{{ page?.readingTime }} {{ $t("writing.readingTime") }}</p>
        <p class="hidden sm:block">
          |
        </p>
        <UTooltip
          :text="$t('writing.copy_link')"
          :shortcuts="['⌘', 'K']"
        >
          <p
            class="flex cursor-pointer select-none items-center gap-1 transition-colors duration-200 hover:text-primary"
            @click="copyArticleLink"
          >
            {{ $t("writing.share") }}
          </p>
        </UTooltip>
      </div>
      <ContentRenderer
        v-if="page"
        :dir="localeProperties?.dir ?? 'ltr'"
        :value="page"
      />
    </article>
  </div>
</template>

<style scoped>
.info-section {
  font-weight: 200;
  color: #7d8084;
  text-decoration: none;
  text-align: left;
}
</style>
