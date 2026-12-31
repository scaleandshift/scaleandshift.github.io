import type { APIContext } from "astro";
import { posts } from "../posts";

export const GET = ({ site }: APIContext) => {
  const urls = ["/", "/profile/", "/tags/", ...posts.map((post) => `/posts/${post.id}/`)];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `<url><loc>${new URL(url, site)}</loc></url>`).join("\n")}
</urlset>`,
  );
};
