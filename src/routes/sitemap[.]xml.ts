import { createFileRoute } from "@tanstack/react-router";
import { getBlogList } from "@/lib/content";
import { NAV_ITEMS } from "@/lib/constants";
import { absoluteUrl, escapeXml } from "@/lib/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const posts = getBlogList();
        const urls = [
          ...NAV_ITEMS.map((item) => ({
            loc: absoluteUrl(item.to),
            lastmod: posts[0]?.date,
          })),
          ...posts.map((post) => ({
            loc: absoluteUrl(`/blogs/${post.slug}`),
            lastmod: post.date,
          })),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
            .map(
              ({ loc, lastmod }) =>
                `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ""}</url>`,
            )
            .join("\n")}
</urlset>
`;
        return new Response(body, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
