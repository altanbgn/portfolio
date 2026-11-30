import { createFileRoute, Link } from "@tanstack/react-router";
import { Prompt, Rule } from "@/components/terminal";
import { getBlogList } from "@/lib/content";
import { absoluteUrl, jsonLd, PERSON, SITE, seo } from "@/lib/site";
import { useReveal } from "@/lib/use-reveal";

export const Route = createFileRoute("/blogs/")({
  loader: () => getBlogList(),
  head: ({ loaderData }) => ({
    ...seo({
      title: `Blog — ${SITE.author}`,
      description: `Writing by ${SITE.author} on software engineering, design systems and interfaces.`,
      path: "/blogs",
    }),
    scripts: [
      jsonLd({
        "@type": "Blog",
        url: absoluteUrl("/blogs"),
        name: `${SITE.name} — blogs`,
        author: { "@id": PERSON["@id"] },
        blogPost: (loaderData ?? []).map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: absoluteUrl(`/blogs/${post.slug}`),
          ...(post.date && { datePublished: post.date }),
        })),
      }),
    ],
  }),
  component: Blogs,
});

function Blogs() {
  const posts = Route.useLoaderData();
  const scope = useReveal();

  return (
    <div ref={scope} className="flex flex-col gap-6">
      <h1 className="sr-only">{"Blog"}</h1>
      <Prompt path="~/blogs">{"ls -t"}</Prompt>
      <Rule>{`${posts.length} ${posts.length === 1 ? "post" : "posts"}`}</Rule>
      {posts.length === 0 ? (
        <p data-reveal className="text-muted-foreground">
          {"ls: no posts yet."}
        </p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.slug} data-reveal>
              <Link
                to="/blogs/$slug"
                params={{ slug: post.slug }}
                className="row grid-cols-[6.5rem_1fr]"
              >
                <time
                  className="text-muted-foreground tabular-nums"
                  dateTime={post.date}
                >
                  {post.date ?? "----------"}
                </time>
                <span className="min-w-0">
                  <span className="font-semibold">{post.title}</span>
                  {post.description && (
                    <span className="block truncate text-muted-foreground">
                      {post.description}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
