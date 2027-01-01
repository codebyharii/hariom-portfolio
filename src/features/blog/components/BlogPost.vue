<script setup lang="ts">
import { computed } from "vue";
import Button from "../../../components/Button.vue";
import Link from "../../../components/Link.vue";
import ArrowRight from "../../../components/icons/ArrowRight.vue";
import { useRouter } from "../../../composables/useRouter";
import { formatDate, posts, readingMinutes } from "../../../content/blog";
import { t } from "../../../i18n/utils/translate";

import type { BlogPost } from "../../../content/blog/types";

const { post } = defineProps<{
  post: BlogPost;
}>();

const router = useRouter();

const nextPost = computed(() => posts[(posts.indexOf(post) + 1) % posts.length]!);

// Links inside the text are plain HTML: keep the internal ones inside the app
const handleClick = (event: MouseEvent) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const href = (event.target as HTMLElement).closest("a")?.getAttribute("href");
  if (!href?.startsWith("/")) return;
  event.preventDefault();
  router.push(href);
};
</script>

<template>
  <article class="post">
    <header class="post-header">
      <p class="post-meta">
        {{ post.tag }} · {{ formatDate(post.date) }} · {{ t("min-read", { minutes: readingMinutes(post) }) }}
      </p>
      <h1 class="post-title">{{ post.title }}</h1>
      <p class="post-summary">{{ post.summary }}</p>
    </header>

    <div class="post-body" @click="handleClick">
      <template v-for="(block, index) in post.blocks" :key="index">
        <p v-if="block.type === 'text'" v-html="block.html"></p>
        <h2 v-else-if="block.type === 'heading'">{{ block.text }}</h2>
        <ul v-else-if="block.type === 'list'">
          <li v-for="item in block.items" :key="item" v-html="item"></li>
        </ul>
        <ol v-else-if="block.type === 'steps'" class="post-steps">
          <li v-for="[title, text] in block.items" :key="title">
            <strong>{{ title }}</strong>
            <span v-html="text"></span>
          </li>
        </ol>
        <figure v-else-if="block.type === 'code'">
          <pre tabindex="0"><code>{{ block.code.trim() }}</code></pre>
          <figcaption v-if="block.source">{{ block.source }}</figcaption>
        </figure>
        <figure v-else-if="block.type === 'table'">
          <div class="post-table" tabindex="0">
            <table>
              <thead>
                <tr>
                  <th v-for="cell in block.head" :key="cell" scope="col">{{ cell }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in block.rows" :key="row[0]">
                  <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
        </figure>
        <aside v-else class="post-note" v-html="block.html"></aside>
      </template>
    </div>

    <footer class="post-footer">
      <div class="post-buttons">
        <Link href="https://recall.xatom.in" external data-cursor="arrow-external">
          <Button renderAs="div" variant="accent">{{ t("live-view") }}</Button>
        </Link>
        <Link href="https://github.com/codebyharii/multi-source-rag-search" external data-cursor="arrow-external">
          <Button renderAs="div" variant="border">{{ t("source-code") }}</Button>
        </Link>
        <Link to="/blog" data-sound="click">
          <Button renderAs="div" variant="border">{{ t("all-posts") }}</Button>
        </Link>
      </div>
      <Link
        :to="`/blog/${nextPost.slug}`"
        class="post-next children-unclickable"
        data-cursor="arrow"
        data-sound="click"
        data-hoversound="hover"
      >
        <div>
          <p class="post-meta">{{ t("next-post") }}</p>
          <p class="post-next-title">{{ nextPost.title }}</p>
        </div>
        <ArrowRight class="post-next-arrow" />
      </Link>
    </footer>
  </article>
</template>

<style scoped lang="scss">
.post {
  width: 100%;
  max-width: 720px;

  &-meta {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-text-300);
  }

  &-title {
    margin: var(--space-sm) 0 var(--space-md);
    font-weight: 900;
    font-size: 36px;
    line-height: var(--line-height-title);
    text-wrap: balance;

    @include mixins.mq("md") {
      font-size: 52px;
    }
  }

  &-summary {
    font-size: var(--font-size-xl);
    line-height: 1.45;
    color: var(--color-text-300);
  }

  &-body {
    margin-top: var(--space-xxl);
    font-size: var(--font-size-lg);
    line-height: 1.65;
    letter-spacing: 0.01em;

    > * + * {
      margin-top: 20px;
    }

    h2 {
      margin-top: var(--space-xxl);
      font-size: var(--font-size-title-sm);
      line-height: 1.2;
    }

    ul {
      padding-left: 1.3em;
      list-style: disc;

      li + li {
        margin-top: var(--space-xs);
      }
    }

    :deep(a) {
      color: var(--color-accent-400);
      font-weight: 700;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    :deep(code) {
      font-family: "ProFontWindows", monospace;
      font-size: 0.88em;
      letter-spacing: 0;
    }

    :deep(:not(pre) > code) {
      padding: 2px 6px;
      border-radius: var(--radius-sm);
      background-color: var(--color-grayscale-400);
      overflow-wrap: anywhere;
    }

    figure {
      margin-left: 0;
      margin-right: 0;
    }

    figcaption {
      margin-top: var(--space-xs);
      font-size: var(--font-size-sm);
      line-height: 1.4;
      color: var(--color-text-300);
    }

    pre {
      margin: 0;
      padding: var(--space-md);
      overflow-x: auto;
      border-radius: var(--radius-lg);
      background-color: #2d2a24;
      color: #f5efe6;
      font-size: var(--font-size-md);
      line-height: 1.5;
    }
  }

  &-steps {
    padding: 0;
    list-style: none;
    counter-reset: step;

    li {
      position: relative;
      padding: 0 0 var(--space-md) 48px;
      counter-increment: step;

      &::before {
        content: counter(step);
        position: absolute;
        left: 0;
        top: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background-color: var(--color-accent-400);
        color: var(--color-accent-text-400);
        font-size: var(--font-size-sm);
        font-weight: 700;
      }

      &:not(:last-child)::after {
        content: "";
        position: absolute;
        left: 14px;
        top: 34px;
        bottom: 4px;
        width: 2px;
        background-color: var(--color-grayscale-500);
      }
    }

    strong {
      display: block;
    }
  }

  &-table {
    overflow-x: auto;
    border-radius: var(--radius-lg);
    background-color: var(--color-background-400);

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--font-size-md);
      line-height: 1.4;
      font-variant-numeric: tabular-nums;
    }

    th,
    td {
      padding: var(--space-sm) var(--space-md);
      text-align: left;
      vertical-align: top;
    }

    th {
      font-weight: 700;
    }

    td {
      border-top: 1px solid var(--color-grayscale-500);
    }
  }

  &-note {
    padding: var(--space-md);
    border-radius: var(--radius-lg);
    background-color: var(--color-grayscale-400);
  }

  &-footer {
    margin-top: var(--space-xxxl);
  }

  &-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
  }

  &-next {
    margin-top: var(--space-lg);
    padding: var(--space-md) var(--space-lg);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-lg);
    border-radius: var(--radius-xl);
    background-color: var(--color-background-400);
    transition: background-color 0.1s ease-in-out;

    @include mixins.hover {
      &:hover {
        background-color: var(--color-grayscale-400);
      }
    }

    &:focus-visible {
      outline: 3px solid var(--color-accent-400);
      outline-offset: 2px;
    }

    &-title {
      font-size: var(--font-size-title-xs);
      font-weight: 700;
      line-height: 1.25;
    }

    &-arrow {
      flex-shrink: 0;
      width: var(--icon-size-md);
    }
  }
}
</style>
