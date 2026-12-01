import { useRef } from "react";
import { Glitch } from "@/components/glitch";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * A page's main title in chrome capitals. On load each letter condenses out
 * of a blur, from the middle outward, then one flash of light runs across the
 * word before it settles into the usual slow glint. Size, weight and leading
 * come from `className`.
 */
export function HeroTitle({
	children,
	className,
}: {
	children: string;
	className?: string;
}) {
	const ref = useRef<HTMLHeadingElement>(null);

	useGSAP(
		() => {
			const h1 = ref.current;
			const text = h1?.querySelector(".glitch");
			if (!h1 || !text) return;
			const mm = gsap.matchMedia();
			mm.add(MOTION_OK, () => {
				// Per-letter chrome while split: the word-level gradient can't clip
				// to letters that are moving independently.
				h1.classList.remove("chrome", "glint");
				// Words keep letters from wrapping mid-word on long titles.
				const split = SplitText.create(text, {
					type: "words, chars",
					charsClass: "chrome",
				});
				const restore = () => {
					split.revert();
					h1.classList.add("chrome", "glint");
				};

				gsap
					.timeline({ delay: 0.2, onComplete: restore })
					.from(split.chars, {
						autoAlpha: 0,
						yPercent: 40,
						scaleY: 1.5,
						filter: "blur(12px)",
						transformOrigin: "50% 100%",
						duration: 1.3,
						stagger: {
							amount: Math.min(0.6, split.chars.length * 0.05),
							from: "center",
						},
					})
					.fromTo(
						split.chars,
						{ backgroundPosition: "-150% 0, 0 0" },
						{
							backgroundPosition: "250% 0, 0 0",
							duration: 0.8,
							ease: "power2.inOut",
							stagger: 0.025,
						},
						"-=0.5",
					);

				return restore;
			});
		},
		{ scope: ref, dependencies: [children], revertOnUpdate: true },
	);

	return (
		<h1
			ref={ref}
			className={cn("font-display chrome glint uppercase", className)}
		>
			<Glitch>{children}</Glitch>
		</h1>
	);
}
