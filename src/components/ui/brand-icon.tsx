import type { SimpleIcon } from "simple-icons";

import { cn } from "@/lib/utils";

/**
 * What `<BrandIcon>` needs from an icon. Any Simple Icons entry fits, and so do
 * the local glyphs in `./brand-icons` for brands Simple Icons dropped.
 */
export type BrandGlyph = Pick<SimpleIcon, "title" | "hex" | "path">;

/** Renders a brand glyph (24×24 path) in `currentColor`, sized to the text. */
function BrandIcon({
	icon,
	className,
}: {
	icon: BrandGlyph;
	className?: string;
}) {
	return (
		<svg
			role="img"
			aria-hidden
			viewBox="0 0 24 24"
			fill="currentColor"
			className={cn("size-[1em] shrink-0", className)}
		>
			<path d={icon.path} />
		</svg>
	);
}

export { BrandIcon };
