import {
	ArrowDown01Icon,
	ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { type MouseEvent, useRef } from "react";
import { Link } from "@/components/ui/link";
import { duration, type Job } from "@/lib/experience";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import DateRange from "./date-range";

/** `ailab.mn` from `https://ailab.mn/`. */
const displayUrl = (url: string) =>
	url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * One role as a window that folds open. Opening grows the height and slides
 * the highlights in; closing is quicker than opening. `data-state` flips the
 * moment the user clicks so the chevron answers immediately, even while the
 * body is still animating. With reduced motion it's a plain native toggle.
 */
export default function JobItem({
	job,
	defaultOpen,
}: {
	job: Job;
	defaultOpen: boolean;
}) {
	const details = useRef<HTMLDetailsElement>(null);
	const body = useRef<HTMLDivElement>(null);
	const { contextSafe } = useGSAP({ scope: details });

	const toggle = contextSafe((e: MouseEvent) => {
		const el = details.current;
		const content = body.current;
		if (!el || !content || prefersReducedMotion()) return;
		e.preventDefault();
		gsap.killTweensOf([content, ...content.querySelectorAll("li")]);
		const opening = el.dataset.state !== "open";
		el.dataset.state = opening ? "open" : "closed";

		if (opening) {
			el.open = true;
			gsap.fromTo(
				content,
				{ height: 0, autoAlpha: 0 },
				{
					height: "auto",
					autoAlpha: 1,
					duration: 0.4,
					ease: "expo.out",
					clearProps: "height,opacity,visibility",
				},
			);
			gsap.from(content.querySelectorAll("li"), {
				x: -8,
				autoAlpha: 0,
				duration: 0.35,
				stagger: 0.04,
				delay: 0.05,
				ease: "power3.out",
				clearProps: "transform,opacity,visibility",
			});
		} else {
			gsap.to(content, {
				height: 0,
				autoAlpha: 0,
				duration: 0.24,
				ease: "power2.inOut",
				onComplete: () => {
					el.open = false;
					gsap.set(content, { clearProps: "height,opacity,visibility" });
				},
			});
		}
	});

	return (
		<details
			ref={details}
			open={defaultOpen}
			data-state={defaultOpen ? "open" : "closed"}
			// Keeps data-state right when the native toggle runs (reduced motion, find-in-page).
			onToggle={(e) => {
				e.currentTarget.dataset.state = e.currentTarget.open
					? "open"
					: "closed";
			}}
			className="group panel"
		>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: <summary> is natively interactive; the click only animates the native toggle */}
			<summary
				onClick={toggle}
				className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 transition-colors duration-150 select-none hover:bg-white/[0.03] focus-visible:-outline-offset-4 active:bg-white/[0.05] [&::-webkit-details-marker]:hidden"
			>
				<span className="flex min-w-0 flex-col gap-1.5">
					<span className="font-display text-xl font-bold uppercase leading-none text-primary">
						{job.company}
					</span>
					<span className="font-label text-muted-foreground">{job.role}</span>
				</span>
				<span className="flex items-center gap-4">
					<span className="hidden flex-col items-end gap-1 text-xs tabular-nums sm:flex">
						<DateRange job={job} />
						<span className="text-muted-foreground">{duration(job)}</span>
					</span>
					<HugeiconsIcon
						icon={ArrowDown01Icon}
						size={16}
						strokeWidth={1.75}
						aria-hidden
						className="ease-out-strong text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
					/>
				</span>
				{/* Dates move under the title on small screens. */}
				<span className="text-xs tabular-nums text-muted-foreground sm:hidden">
					<DateRange job={job} />
					{` · ${duration(job)}`}
				</span>
			</summary>
			<div ref={body} className="overflow-hidden">
				<div className="mx-5 h-px bg-linear-to-r from-white/20 to-transparent" />
				<ul className="flex flex-col gap-2 px-5 pt-4 pb-5 text-foreground/85">
					{job.highlights.map((h) => (
						<li key={h} className="relative pl-5">
							<span
								aria-hidden
								className="sigil absolute top-[0.55em] left-0 size-2"
							/>
							{h}
						</li>
					))}
					{job.url && (
						<li className="pt-2">
							<Link
								to={job.url}
								className="font-label inline-flex items-center gap-1.5 no-underline"
							>
								{displayUrl(job.url)}
								<HugeiconsIcon
									icon={ArrowUpRight01Icon}
									size={13}
									strokeWidth={2}
									aria-hidden
								/>
							</Link>
						</li>
					)}
				</ul>
			</div>
		</details>
	);
}
