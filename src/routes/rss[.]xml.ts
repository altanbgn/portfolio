import { createFileRoute } from "@tanstack/react-router";
import { getBlogList } from "@/lib/content";
import { absoluteUrl, escapeXml, SITE } from "@/lib/site";

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () => {
        const items = getBlogList()
          .map((post) => {
            const url = absoluteUrl(`/blogs/${post.slug}`);
            const date = post.date ? new Date(post.date) : null;
            return [
              "    <item>",
              `      <title>${escapeXml(post.title)}</title>`,
              `      <link>${escapeXml(url)}</link>`,
              `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
              post.description &&
              `      <description>${escapeXml(post.description)}</description>`,
              date &&
              !Number.isNaN(date.getTime()) &&
              `      <pubDate>${date.toUTCString()}</pubDate>`,
              "    </item>",
            ]
              .filter(Boolean)
              .join("\n");
          })
          .join("\n");
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE.name} — blogs`)}</title>
    <link>${escapeXml(absoluteUrl("/blogs"))}</link>
    <description>${escapeXml(`Writing by ${SITE.author}.`)}</description>
    <language>en</language>
    <atom:link href="${escapeXml(absoluteUrl("/rss.xml"))}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
        return new Response(body, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
