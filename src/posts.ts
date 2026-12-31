import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

export const posts = (await getCollection("posts")).sort(
  (a, b) => b.data.date.getTime() - a.data.date.getTime(),
);

export const tags = [...new Set(posts.flatMap((p) => p.data.categories))].sort();

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** First paragraph of the post as plain text, cut at a word boundary. */
export function excerpt(post: Post, max = 160) {
  const paragraph = post.body!.split(/\n\s*\n/).map((p) => p.trim()).find((p) => /^\w/.test(p)) ?? "";
  const text = paragraph.replace(/\[(.+?)\]\(.+?\)/g, "$1").replace(/[*`]/g, "").replace(/\s+/g, " ");
  return text.length <= max ? text : text.slice(0, max).replace(/\W*\s\S*$/, "") + "…";
}
