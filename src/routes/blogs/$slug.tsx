import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { MarkdownContent } from "@/components/markdown";
import { Glitch, Prompt } from "@/components/terminal";
import { Link } from "@/components/ui/link";
import { getBlogPost } from "@/lib/content";
import { absoluteUrl, jsonLd, PERSON, SITE, seo } from "@/lib/site";
import { useReveal } from "@/lib/use-reveal";

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) => {
    if (!post) return {};
    const description = post.description ?? `${post.title}, by ${SITE.author}.`;
    const path = `/blogs/${post.slug}`;
    return {
      ...seo({
        title: `${post.title} — ${SITE.author}`,
        description,
        path,
        type: "article",
        extra: [
          { property: "article:author", content: SITE.author },
          ...(post.date
            ? [{ property: "article:published_time", content: post.date }]
            : []),
        ],
      }),
      scripts: [
        jsonLd({
          "@type": "BlogPosting",
          headline: post.title,
          description,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          ...(post.date && {
            datePublished: post.date,
            dateModified: post.date,
          }),
          author: PERSON,
          inLanguage: "en",
        }),
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const post = Route.useLoaderData();
  const scope = useReveal<HTMLElement>([post.slug]);

  return (
    <article ref={scope} className="flex flex-col gap-8">
      <Link
        data-reveal
        variant="muted"
        className="inline-flex items-center gap-2 self-start"
        to="/blogs"
      >
        <HugeiconsIcon
          icon={ArrowLeft02Icon}
          size={16}
          strokeWidth={2}
          aria-hidden
        />
        {"cd .."}
      </Link>
      <Prompt path="~/blogs">{`cat ${post.slug}.mdx`}</Prompt>
      <header
        data-reveal
        className="flex flex-col gap-3 border-b border-dashed border-border pb-6"
      >
        <h1 className="text-3xl font-black leading-tight tracking-tight md:text-4xl">
          <Glitch>{post.title}</Glitch>
        </h1>
        {post.date && (
          <time
            className="text-sm text-muted-foreground tabular-nums"
            dateTime={post.date}
          >
            {post.date}
          </time>
        )}
      </header>
      <div data-reveal>
        <MarkdownContent document={post.document} />
      </div>
    </article>
  );
}
