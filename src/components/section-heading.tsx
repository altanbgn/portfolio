import { type ReactNode, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Section heading: a small index, a title in silver capitals, then a hairline
 * that ends in a sigil star.
 *   01  EXPERIENCE ─────────────── ✦
 * As it scrolls into view the title wipes in left to right, the hairline
 * draws out behind it and the star turns into place.
 */
export function SectionHeading({
	index,
	children,
	id,
	as: Tag = "h2",
	className,
}: {
	index?: string;
	children: ReactNode;
	/** Id for the heading, so a section can point at it with aria-labelledby. */
	id?: string;
	as?: "h1" | "h2";
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();
			mm.add(MOTION_OK, () => {
				gsap
					.timeline({
						scrollTrigger: {
							trigger: ref.current,
							start: "top 88%",
							once: true,
						},
					})
					.from("[data-index]", { autoAlpha: 0, x: -10, duration: 0.7 })
					.fromTo(
						"[data-title]",
						{ clipPath: "inset(-20% 100% -20% 0)", x: -12 },
						{
							clipPath: "inset(-20% 0% -20% 0)",
							x: 0,
							duration: 1.1,
							ease: "expo.inOut",
						},
						0,
					)
					.from(
						"[data-line]",
						{
							scaleX: 0,
							transformOrigin: "0 50%",
							duration: 1.2,
							ease: "expo.inOut",
						},
						0.25,
					)
					.from(
						"[data-star]",
						{ autoAlpha: 0, scale: 0.4, rotation: -120, duration: 0.9 },
						0.8,
					);
			});
		},
		{ scope: ref },
	);

	return (
		<div ref={ref} className={cn("flex items-end gap-4", className)}>
			{index && (
				<span data-index className="font-label pb-1.5 text-muted-foreground">
					{index}
				</span>
			)}
			<Tag
				id={id}
				data-title
				className="font-display chrome text-2xl font-semibold uppercase leading-none md:text-[1.75rem]"
			>
				{children}
			</Tag>
			<span
				aria-hidden
				data-line
				className="mb-2 h-px flex-1 bg-linear-to-r from-white/40 to-white/5"
			/>
			<span aria-hidden data-star className="sigil mb-1 size-2.5" />
		</div>
	);
}
