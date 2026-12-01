import type { ComponentProps } from "react";
import { Link } from "@/components/ui/link";

/** Relative links, fragments and these schemes are allowed; anything else (e.g. `javascript:`) is dropped. */
const SAFE_HREF = /^(?:https?:|mailto:|tel:|\/|#|\.{0,2}\/|[^:]*$)/i;

/** Links inside rendered Markdown: routed through <Link>, unsafe hrefs rendered as plain text. */
export function MarkdownLink({ href, ...props }: ComponentProps<"a">) {
	return href && SAFE_HREF.test(href.trim()) ? (
		<Link to={href} {...props} />
	) : (
		<span {...props} />
	);
}
