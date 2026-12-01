import { useId, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ChromeFill } from "./chrome-fill";
import { DIVIDER_SPIKES, DIVIDER_SPINE, spikePath, star } from "./geometry";
import { growSpikes } from "./grow-spikes";
import { Spikes } from "./spikes";

/**
 * A horizontal sigil flourish between sections, centred in its column. When
 * it scrolls into view the centre star turns in and the barbs grow outward
 * from the middle.
 */
export function SigilDivider({ className }: { className?: string }) {
	const id = useId();
	const ref = useRef<SVGSVGElement>(null);

	useGSAP(
		() => {
			const svg = ref.current;
			if (!svg) return;
			const mm = gsap.matchMedia();
			mm.add(MOTION_OK, () => {
				gsap
					.timeline({
						scrollTrigger: { trigger: svg, start: "top 90%", once: true },
					})
					.from("[data-star]", {
						autoAlpha: 0,
						scale: 0.3,
						rotation: -180,
						svgOrigin: "0 0",
						duration: 1,
					})
					.from(
						"[data-spine]",
						{ scaleY: 0, svgOrigin: "0 0", duration: 0.8 },
						0.1,
					)
					.add(growSpikes(svg, { duration: 1.2 }), 0.15);
			});
		},
		{ scope: ref },
	);

	return (
		<svg
			ref={ref}
			viewBox="-200 -20 400 40"
			aria-hidden
			className={cn(
				"pointer-events-none mx-auto block h-6 w-full max-w-md overflow-visible",
				className,
			)}
		>
			<ChromeFill id={id} />
			<g fill={`url(#${id})`}>
				<Spikes spikes={DIVIDER_SPIKES} />
				<path data-spine d={spikePath(DIVIDER_SPINE)} />
				<path data-star d={star(0, 0, 12)} />
			</g>
		</svg>
	);
}
