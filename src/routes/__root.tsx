import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { jsonLd, PERSON, SITE, SITE_URL, seo } from "@/lib/site";
import appCss from "../styles.css?url";
import Nav from "./-components/nav";
import StatusBar from "./-components/status-bar";
import VimKeys from "./-components/vim";

export const Route = createRootRoute({
  head: () => {
    const page = seo({
      title: SITE.title,
      description: SITE.description,
      path: "/",
    });
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#070707" },
        { name: "color-scheme", content: "dark" },
        { name: "author", content: SITE.author },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:site_name", content: SITE.name },
        { property: "og:locale", content: SITE.locale },
        { name: "twitter:card", content: "summary" },
        ...page.meta,
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        {
          rel: "alternate",
          type: "application/rss+xml",
          title: `${SITE.name} — blogs`,
          href: "/rss.xml",
        },
      ],
      scripts: [
        jsonLd({
          "@graph": [
            PERSON,
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: SITE.name,
              description: SITE.description,
              inLanguage: "en",
              publisher: { "@id": PERSON["@id"] },
            },
          ],
        }),
      ],
    };
  },
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="crt">
        <div className="flex min-h-dvh flex-col">
          <div className="mx-auto grid w-full max-w-5xl flex-1 gap-12 px-4 py-10 md:grid-cols-[160px_1fr] md:gap-16 md:px-8 md:py-16">
            <Nav />
            <main className="min-w-0 pb-16">{children}</main>
          </div>
          <StatusBar />
        </div>
        <VimKeys />
        {import.meta.env.DEV && (
          <TanStackDevtools
            config={{ position: "bottom-right" }}
            plugins={[
              {
                name: "Tanstack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        )}
        <Scripts />
      </body>
    </html>
  );
}
