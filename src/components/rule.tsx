import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small meta label followed by a hairline: `3 entries ────────`. */
export function Rule({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			data-reveal
			className={cn(
				"font-label flex items-center gap-3 text-muted-foreground",
				className,
			)}
		>
			<span>{children}</span>
			<span aria-hidden className="h-px flex-1 bg-white/10" />
		</div>
	);
}
