import type { MarkdownDocument } from "@tanstack/markdown";
import { Markdown, type MarkdownComponents } from "@tanstack/markdown/react";
import { MarkdownLink } from "@/components/markdown-link";

const components = { a: MarkdownLink } satisfies MarkdownComponents;

/** Renders a parsed Markdown document with the site's prose styles (`.markdown` in styles.css). */
export function MarkdownContent({ document }: { document: MarkdownDocument }) {
	return (
		<div className="markdown">
			<Markdown components={components}>{document}</Markdown>
		</div>
	);
}
