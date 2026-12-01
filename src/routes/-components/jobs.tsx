import { useRef } from "react";
import { EXPERIENCE } from "@/lib/experience";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import JobItem from "./job-item";

/**
 * Roles as a timeline: a star per role, joined by a hairline rail. The rail
 * draws itself down as you scroll, and each star turns in as its role
 * arrives. The current role's star glows mako.
 */
export default function Jobs() {
	const ref = useRef<HTMLOListElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();
			mm.add(MOTION_OK, () => {
				for (const item of gsap.utils.toArray<HTMLElement>("[data-job]")) {
					gsap.from(item.querySelector("[data-rail]"), {
						scaleY: 0,
						transformOrigin: "50% 0",
						ease: "none",
						scrollTrigger: {
							trigger: item,
							start: "top 70%",
							end: "bottom 55%",
							scrub: 0.6,
						},
					});
					gsap.from(item.querySelector("[data-node]"), {
						autoAlpha: 0,
						scale: 0.4,
						rotation: -150,
						duration: 0.9,
						scrollTrigger: { trigger: item, start: "top 85%", once: true },
					});
				}
			});
		},
		{ scope: ref },
	);

	return (
		<ol ref={ref} className="flex flex-col">
			{EXPERIENCE.map((job, i) => (
				<li
					key={`${job.company}-${job.start}`}
					data-reveal
					data-job
					className="group/item relative grid grid-cols-[1.25rem_1fr] gap-x-4 pb-4 last:pb-0"
				>
					<span aria-hidden className="relative flex justify-center">
						<span
							data-rail
							className="absolute top-7 -bottom-4 w-px bg-linear-to-b from-white/25 to-white/5 group-last/item:hidden"
						/>
						<span
							data-node
							className={
								job.end ? "sigil mt-5 size-3" : "sigil sigil-live mt-5 size-3"
							}
						/>
					</span>
					<JobItem job={job} defaultOpen={i === 0} />
				</li>
			))}
		</ol>
	);
}
