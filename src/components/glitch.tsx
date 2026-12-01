import { cn } from "@/lib/utils";

/**
 * Text with a brief tear every few seconds, faster on hover. `children` must
 * be a plain string so the pseudo-element copies can mirror it.
 */
export function Glitch({
	children,
	className,
}: {
	children: string;
	className?: string;
}) {
	return (
		<span className={cn("glitch", className)} data-text={children}>
			{children}
		</span>
	);
}
