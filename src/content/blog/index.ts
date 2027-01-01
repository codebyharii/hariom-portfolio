import howRecallWorks from "./how-recall-works";
import hybridSearch from "./hybrid-search";
import citations from "./citations";
import agenticSearch from "./agentic-search";
import modelFallback from "./model-fallback";

import type { BlogPost } from "./types";

// Reading order: the overview first, then one part of the system per post
export const posts: readonly BlogPost[] = [howRecallWorks, hybridSearch, citations, agenticSearch, modelFallback];

export const findPost = (slug: string | null) => posts.find((post) => post.slug === slug) ?? null;

const WORDS_PER_MINUTE = 200;

export const readingMinutes = (post: BlogPost) => {
  const text = JSON.stringify(post.blocks).replace(/<[^>]+>/g, " ");
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE));
};

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
