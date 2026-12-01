import { gsap } from "@/lib/gsap";

/**
 * Timeline that grows every `[data-spike]` inside `root` out of its own root
 * point (`data-origin`), staggered in document order.
 */
export function growSpikes(root: Element, vars: gsap.TweenVars = {}) {
	const spikes = gsap.utils.toArray<SVGPathElement>(
		root.querySelectorAll("[data-spike]"),
	);
	const tl = gsap.timeline();
	spikes.forEach((el, i) => {
		tl.from(
			el,
			{
				scale: 0,
				svgOrigin: el.dataset.origin,
				duration: 1,
				ease: "expo.out",
				...vars,
			},
			i * 0.03,
		);
	});
	return tl;
}
