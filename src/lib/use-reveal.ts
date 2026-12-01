import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const SCRAMBLE_CHARS = "✦✧+×/\\|—·";

/**
 * Entrance for everything inside the returned ref:
 * - `[data-reveal]` elements rise out of a soft blur as they scroll into
 *   view, staggered when several arrive together.
 * - `[data-scramble]` elements resolve from sigil glyphs into their text.
 * With reduced motion, reveals become a plain short fade and nothing moves.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
	dependencies: unknown[] = [],
) {
	const scope = useRef<T>(null);

	useGSAP(
		() => {
			const root = scope.current;
			if (!root) return;
			const items = Array.from(
				root.querySelectorAll<HTMLElement>("[data-reveal]"),
			);
			const mm = gsap.matchMedia();

			mm.add(
				{ motion: MOTION_OK, reduced: "(prefers-reduced-motion: reduce)" },
				({ conditions }) => {
					const motion = Boolean(conditions?.motion);
					gsap.set(
						items,
						motion
							? { autoAlpha: 0, y: 20, filter: "blur(6px)" }
							: { autoAlpha: 0 },
					);
					ScrollTrigger.batch(items, {
						start: "top 92%",
						once: true,
						onEnter: (batch) =>
							gsap.to(batch, {
								autoAlpha: 1,
								...(motion && { y: 0, filter: "blur(0px)" }),
								duration: motion ? 0.9 : 0.3,
								ease: motion ? "expo.out" : "none",
								stagger: motion ? 0.07 : 0,
								overwrite: true,
								clearProps: "transform,filter",
							}),
					});

					if (!motion) return;
					for (const el of root.querySelectorAll<HTMLElement>(
						"[data-scramble]",
					)) {
						const text = el.textContent ?? "";
						gsap.to(el, {
							duration: Math.min(1.4, 0.5 + text.length * 0.03),
							delay: Number(el.dataset.scramble) || 0,
							ease: "none",
							scrambleText: {
								text,
								chars: SCRAMBLE_CHARS,
								speed: 0.5,
								revealDelay: 0.2,
							},
						});
					}
				},
			);
		},
		{ scope, dependencies, revertOnUpdate: true },
	);

	return scope;
}
