import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../config";
import { excerpt, posts } from "../posts";

export const GET = (context: APIContext) =>
  rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: excerpt(post),
      categories: post.data.categories,
      link: `/posts/${post.id}/`,
    })),
  });
