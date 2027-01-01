import { watchEffect } from "vue";
import { blogSlug } from "./useRouteObserver";
import { findPost } from "../content/blog";

export const usePageTitle = () => {
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  const defaultTitle = document.title;
  const defaultDescription = description?.content ?? "";

  watchEffect(() => {
    const post = findPost(blogSlug.value);
    const pageTitle = post?.title ?? (blogSlug.value !== null ? "Blog" : null);

    document.title = pageTitle ? `${pageTitle} - Hari Om Singh` : defaultTitle;
    if (description) description.content = post?.summary ?? defaultDescription;
  });
};
