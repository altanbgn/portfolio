import { useId, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ChromeFill } from "./chrome-fill";
import {
	HERO_HAIRLINES,
	HERO_SPIKES,
	HERO_SPINE,
	HERO_STARS,
	spikePath,
	star,
} from "./geometry";
import { growSpikes } from "./grow-spikes";
import { Spikes } from "./spikes";

/** Distance of an element's `data-origin` from the centre, for ripple timing. */
function reach(el: Element) {
	const [x, y] = ((el as HTMLElement).dataset.origin ?? "0 0")
		.split(" ")
		.map(Number);
	return Math.hypot(x, y);
}

/**
 * The large cybersigil behind the hero title. On mount the spine shoots out,
 * thorns grow from their roots, stars turn in and hairlines draw on. After
 * that a pulse of light ripples outward every few seconds, and the core star
 * turns slowly. On scroll it draws back and fades.
 *
 * Idle motion pauses whenever the sigil is off screen. The core star is an
 * HTML element, not part of the SVG, so its constant rotation stays on the
 * compositor instead of repainting the whole drawing every frame.
 *
 * `className` positions and sizes the wrapper; keep it at a 4:5 aspect ratio.
 */
export function Sigil({ className }: { className?: string }) {
	const id = useId();
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const root = ref.current;
			const svg = root?.querySelector("svg");
			const core = root?.querySelector<HTMLElement>("[data-core]");
			if (!root || !svg || !core) return;

			const mm = gsap.matchMedia();
			mm.add(MOTION_OK, () => {
				const stars = gsap.utils.toArray<SVGPathElement>(
					svg.querySelectorAll("[data-star]"),
				);

				const intro = gsap
					.timeline({ delay: 0.15 })
					.from("[data-spine]", {
						scaleY: 0,
						svgOrigin: "0 0",
						duration: 1.4,
						ease: "expo.inOut",
					})
					.from(
						core,
						{ autoAlpha: 0, scale: 0.4, rotation: -135, duration: 1.4 },
						0.45,
					)
					.add(growSpikes(svg, { duration: 1.1 }), 0.5)
					.from(
						"[data-hairline]",
						{ drawSVG: 0, duration: 1.8, ease: "power2.inOut", stagger: 0.08 },
						1.1,
					);
				stars.forEach((el, i) => {
					intro.from(
						el,
						{
							autoAlpha: 0,
							scale: 0.3,
							rotation: -135,
							svgOrigin: el.dataset.origin,
							duration: 1.1,
						},
						0.7 + i * 0.05,
					);
				});

				// Idle pulse: thorns and stars dim and flare back, rippling outward
				// from the core in order of distance.
				const pulse = gsap.timeline({
					repeat: -1,
					repeatDelay: 3.5,
					delay: 3.4,
				});
				for (const el of [
					core,
					...svg.querySelectorAll("[data-spike], [data-star]"),
				]) {
					pulse.to(
						el,
						{
							opacity: 0.3,
							duration: 0.35,
							ease: "power2.in",
							yoyo: true,
							repeat: 1,
						},
						reach(el) * 0.006,
					);
				}
				const spin = gsap.to(core, {
					rotation: "+=360",
					duration: 30,
					ease: "none",
					repeat: -1,
					delay: 2,
				});

				// Nothing to see off screen, so nothing to compute.
				ScrollTrigger.create({
					trigger: root,
					start: "top bottom",
					end: "bottom top",
					onToggle: ({ isActive }) => {
						pulse.paused(!isActive);
						spin.paused(!isActive);
					},
				});

				// Scroll: draws back and fades as the hero leaves.
				gsap.to(root, {
					scale: 0.88,
					autoAlpha: 0.06,
					ease: "none",
					scrollTrigger: {
						trigger: root,
						start: "center 45%",
						end: "bottom top",
						scrub: 0.8,
					},
				});
			});
		},
		{ scope: ref },
	);

	return (
		<div ref={ref} aria-hidden className={cn("pointer-events-none", className)}>
			<svg
				viewBox="-160 -200 320 400"
				aria-hidden
				className="size-full overflow-visible"
			>
				<ChromeFill id={id} />
				<g fill="none" stroke={`url(#${id})`} strokeWidth="0.6">
					{HERO_HAIRLINES.map((d) => (
						<path key={d} data-hairline d={d} />
					))}
				</g>
				<g fill={`url(#${id})`}>
					<path data-spine d={spikePath(HERO_SPINE)} />
					<Spikes spikes={HERO_SPIKES} />
					{HERO_STARS.map(([x, y, r]) => (
						<path
							key={`${x},${y}`}
							data-star
							data-origin={`${x} ${y}`}
							d={star(x, y, r)}
						/>
					))}
				</g>
			</svg>
			{/* Core star: 40 of the drawing's 400 units tall, centred. */}
			<span
				data-core
				className="sigil absolute top-1/2 left-1/2 aspect-square h-[10%] -translate-x-1/2 -translate-y-1/2"
			/>
		</div>
	);
}
