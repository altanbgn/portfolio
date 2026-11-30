import type { MarkdownDocument } from "@tanstack/markdown";
import { Markdown, type MarkdownComponents } from "@tanstack/markdown/react";
import { Link } from "@/components/ui/link";

/** Relative links, fragments and these schemes are allowed; anything else (e.g. `javascript:`) is dropped. */
const SAFE_HREF = /^(?:https?:|mailto:|tel:|\/|#|\.{0,2}\/|[^:]*$)/i;

const components = {
	a: ({ href, ...props }) =>
		href && SAFE_HREF.test(href.trim()) ? (
			<Link to={href} {...props} />
		) : (
			<span {...props} />
		),
} satisfies MarkdownComponents;

export function MarkdownContent({ document }: { document: MarkdownDocument }) {
	return (
		<div className="markdown">
			<Markdown components={components}>{document}</Markdown>
		</div>
	);
}
