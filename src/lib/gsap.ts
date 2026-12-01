import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** Registered once here; import gsap and plugins from this module, not from 'gsap'. */
gsap.registerPlugin(
	useGSAP,
	ScrollTrigger,
	SplitText,
	DrawSVGPlugin,
	ScrambleTextPlugin,
);

gsap.defaults({ ease: "expo.out", duration: 0.9 });

// Web fonts change text metrics; re-measure trigger positions once they're in.
if (typeof document !== "undefined") {
	document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/** Media query for gsap.matchMedia(): animate only when motion is welcome. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion() {
	return (
		typeof window !== "undefined" &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
