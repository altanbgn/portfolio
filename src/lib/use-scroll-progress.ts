import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Scroll progress written straight to the DOM: the returned `bar` gets a
 * transform scaleX from 0 to 1 and `label` gets the percentage as text.
 * No React state, so nothing re-renders while scrolling.
 *
 * The scrollable height is measured only when the page or viewport resizes;
 * scroll events just read `scrollY`, so they never force a layout.
 */
export function useScrollProgress() {
	const bar = useRef<HTMLSpanElement>(null);
	const label = useRef<HTMLSpanElement>(null);

	useGSAP(() => {
		const el = bar.current;
		if (!el) return;
		gsap.set(el, { scaleX: 0, transformOrigin: "0 50%" });
		const setScale = gsap.quickTo(el, "scaleX", {
			duration: 0.35,
			ease: "power3.out",
		});
		let max = 1;
		let shown = -1;

		const update = () => {
			const progress =
				max <= 1 ? 1 : gsap.utils.clamp(0, 1, window.scrollY / max);
			setScale(progress);
			const percent = Math.round(progress * 100);
			if (percent !== shown && label.current) {
				shown = percent;
				label.current.textContent = `${percent}%`;
			}
		};
		const measure = () => {
			max = document.documentElement.scrollHeight - window.innerHeight;
			update();
		};

		measure();
		window.addEventListener("scroll", update, { passive: true });
		// Page height changes on navigation and when roles fold open.
		const observer = new ResizeObserver(measure);
		observer.observe(document.body);
		window.addEventListener("resize", measure);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", measure);
			observer.disconnect();
		};
	});

	return { bar, label };
}
