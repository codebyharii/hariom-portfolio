<script setup lang="ts">
import { computed, ref, watch } from "vue";
import Layout from "../../../components/Layout.vue";
import Footer from "../../../components/Footer.vue";
import BlogList from "./BlogList.vue";
import BlogPost from "./BlogPost.vue";
import { blogSlug, overlayVisible } from "../../../composables/useRouteObserver";
import { lenis } from "../../../composables/useScroll";
import { findPost } from "../../../content/blog";

// Keep showing the last page while the blog slides out
const slug = ref(blogSlug.value ?? "");
const post = computed(() => findPost(slug.value));

watch(
  [blogSlug, overlayVisible],
  () => {
    if (blogSlug.value === null) return;
    slug.value = blogSlug.value;
    if (overlayVisible.value) lenis.value?.scrollTo(0, { immediate: true });
  },
  { immediate: true, flush: "post" },
);
</script>

<template>
  <div class="blog project-blog">
    <Layout v-if="overlayVisible" class="blog-layout">
      <BlogPost v-if="post" :key="post.slug" :post="post" />
      <BlogList v-else :not-found="slug !== ''" />
    </Layout>
    <Footer class="blog-footer" />
  </div>
</template>

<style scoped lang="scss">
.blog {
  min-height: calc(var(--lvh) * 100);
  display: flex;
  flex-direction: column;
  background-color: var(--color-background-300);
  color: var(--color-text-400);
  --icon-color: var(--color-text-400);

  &-layout {
    padding: calc(var(--height-header) + 24px) var(--space-outer) var(--space-xxxl);
  }

  &-footer {
    margin-top: auto;
  }
}
</style>
