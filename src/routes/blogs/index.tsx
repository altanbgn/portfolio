import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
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
		<div ref={scope} className="flex max-w-2xl flex-col gap-8">
			<SectionHeading as="h1" index="02">
				{"writing"}
			</SectionHeading>
			<Rule>{`${posts.length} ${posts.length === 1 ? "entry" : "entries"}`}</Rule>
			{posts.length === 0 ? (
				<div
					data-reveal
					className="panel flex flex-col items-center gap-4 px-6 py-14 text-center"
				>
					<span aria-hidden className="sigil size-5" />
					<p className="font-display text-xl uppercase text-primary">
						{"Nothing written yet"}
					</p>
					<p className="text-muted-foreground">{"Check back soon."}</p>
				</div>
			) : (
				<ul data-reveal className="panel py-2">
					{posts.map((post) => (
						<li
							key={post.slug}
							className="border-b border-white/8 last:border-0"
						>
							<Link
								to="/blogs/$slug"
								params={{ slug: post.slug }}
								className="row group grid-cols-[1fr_auto] select-none sm:grid-cols-[6.5rem_1fr_auto]"
							>
								<time
									className="text-xs tabular-nums text-muted-foreground max-sm:col-span-2 max-sm:mb-1"
									dateTime={post.date}
								>
									{post.date ?? "undated"}
								</time>
								<span className="min-w-0">
									<span className="font-display block text-xl font-bold uppercase leading-tight text-primary">
										{post.title}
									</span>
									{post.description && (
										<span className="mt-1 block text-muted-foreground">
											{post.description}
										</span>
									)}
								</span>
								<HugeiconsIcon
									icon={ArrowRight01Icon}
									size={16}
									strokeWidth={1.75}
									aria-hidden
									className="ease-out-strong self-center text-muted-foreground transition-[translate,color] duration-200 group-hover:translate-x-1 group-hover:text-primary"
								/>
							</Link>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
