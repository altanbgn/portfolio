import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { HeroTitle } from "@/components/hero-title";
import { MarkdownContent } from "@/components/markdown";
import { SigilDivider } from "@/components/sigil/sigil-divider";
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
		<article ref={scope} className="flex max-w-2xl flex-col gap-8">
			<Link data-reveal variant="ghost" className="self-start" to="/blogs">
				<HugeiconsIcon
					icon={ArrowLeft02Icon}
					size={14}
					strokeWidth={2}
					aria-hidden
				/>
				{"writing"}
			</Link>
			<header className="flex flex-col gap-4">
				<p
					data-reveal
					className="font-label flex items-center gap-3 text-muted-foreground"
				>
					<span aria-hidden className="sigil size-2.5" />
					{post.date ? (
						<time className="tabular-nums" dateTime={post.date}>
							{post.date}
						</time>
					) : (
						"entry"
					)}
				</p>
				<HeroTitle className="text-4xl font-semibold leading-[1.05] md:text-5xl">
					{post.title}
				</HeroTitle>
				{post.description && (
					<p
						data-reveal
						className="font-display text-xl italic text-foreground/80"
					>
						{post.description}
					</p>
				)}
			</header>
			<SigilDivider />
			<div data-reveal>
				<MarkdownContent document={post.document} />
			</div>
			<SigilDivider />
			<Link data-reveal variant="ghost" className="self-center" to="/blogs">
				<HugeiconsIcon
					icon={ArrowLeft02Icon}
					size={14}
					strokeWidth={2}
					aria-hidden
				/>
				{"all writing"}
			</Link>
		</article>
	);
}
