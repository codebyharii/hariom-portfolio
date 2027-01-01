<script setup lang="ts">
import Link from "../../../components/Link.vue";
import ArrowRight from "../../../components/icons/ArrowRight.vue";
import { formatDate, posts, readingMinutes } from "../../../content/blog";
import { t } from "../../../i18n/utils/translate";

const { notFound } = defineProps<{
  notFound?: boolean;
}>();
</script>

<template>
  <div class="blog-list">
    <p v-if="notFound" class="blog-list-not-found" role="status">{{ t("blog-not-found") }}</p>
    <h1 class="blog-list-title">{{ t("blog") }}</h1>
    <p class="blog-list-intro">{{ t("blog-intro") }}</p>
    <ol class="blog-list-items">
      <li v-for="post in posts" :key="post.slug">
        <Link
          :to="`/blog/${post.slug}`"
          class="blog-list-item children-unclickable"
          data-cursor="arrow"
          data-sound="click"
          data-hoversound="hover"
        >
          <div class="blog-list-item-copy">
            <p class="blog-list-item-meta">
              {{ post.tag }} · {{ formatDate(post.date) }} · {{ t("min-read", { minutes: readingMinutes(post) }) }}
            </p>
            <h2 class="blog-list-item-title">{{ post.title }}</h2>
            <p class="blog-list-item-summary">{{ post.summary }}</p>
          </div>
          <ArrowRight class="blog-list-item-arrow" />
        </Link>
      </li>
    </ol>
  </div>
</template>

<style scoped lang="scss">
.blog-list {
  width: 100%;
  max-width: 860px;

  &-not-found {
    margin-bottom: var(--space-md);
    font-weight: 700;
    color: var(--color-accent-400);
  }

  &-title {
    font-weight: 900;
    font-size: var(--font-size-title-lg);
    line-height: var(--line-height-title);

    @include mixins.mq("md") {
      font-size: var(--font-size-title-xl);
    }
  }

  &-intro {
    margin-top: var(--space-sm);
    max-width: 52ch;
    font-size: var(--font-size-lg);
    line-height: 1.5;
    color: var(--color-text-300);
  }

  &-items {
    margin: var(--space-xxl) 0 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
  }

  &-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-lg);
    padding: var(--space-md);
    border-radius: var(--radius-xl);
    background-color: var(--color-background-400);
    transition: background-color 0.1s ease-in-out;

    @include mixins.mq("md") {
      padding: var(--space-lg);
    }

    @include mixins.hover {
      &:hover {
        background-color: var(--color-grayscale-400);
      }
    }

    &:focus-visible {
      outline: 3px solid var(--color-accent-400);
      outline-offset: 2px;
    }

    &-meta {
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-text-300);
    }

    &-title {
      margin: var(--space-xs) 0;
      font-size: var(--font-size-title-xs);
      line-height: 1.2;

      @include mixins.mq("md") {
        font-size: var(--font-size-title-sm);
      }
    }

    &-summary {
      max-width: 62ch;
      line-height: 1.5;
      color: var(--color-text-300);
    }

    &-arrow {
      flex-shrink: 0;
      width: var(--icon-size-md);
    }
  }
}
</style>
