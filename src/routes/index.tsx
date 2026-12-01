import { Download01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute } from "@tanstack/react-router";
import { HeroTitle } from "@/components/hero-title";
import { MarkdownContent } from "@/components/markdown";
import { SectionHeading } from "@/components/section-heading";
import { Sigil } from "@/components/sigil/sigil";
import { SigilDivider } from "@/components/sigil/sigil-divider";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Link } from "@/components/ui/link";
import { getSummary } from "@/lib/content";
import { EMAIL, RESUME_URL, ROLES, SOCIAL } from "@/lib/profile";
import { SITE, seo } from "@/lib/site";
import { useReveal } from "@/lib/use-reveal";
import Abilities from "./-components/abilities";
import Jobs from "./-components/jobs";

export const Route = createFileRoute("/")({
	loader: () => ({ summary: getSummary() }),
	head: () =>
		seo({
			title: SITE.title,
			description: SITE.description,
			path: "/",
			type: "profile",
		}),
	component: Home,
});

function Home() {
	const { summary } = Route.useLoaderData();
	const scope = useReveal();

	return (
		<div ref={scope} className="flex max-w-2xl flex-col gap-16 md:gap-20">
			<section aria-label="Introduction" className="flex flex-col gap-7">
				<p
					data-reveal
					className="font-label flex items-center gap-3 text-muted-foreground"
				>
					<span aria-hidden className="sigil sigil-live size-2.5" />
					{"profile"}
					<span aria-hidden className="h-px w-16 bg-white/15" />
				</p>

				{/* The sigil is centred on the name itself, not the column. */}
				<div className="relative isolate w-fit max-w-full">
					<Sigil className="absolute top-1/2 left-1/2 -z-10 aspect-[4/5] h-[28rem] -translate-x-1/2 -translate-y-1/2 opacity-30 md:h-[40rem]" />
					{/* Negative margin cancels the trailing letter-spacing so the name, not its box, is centred. */}
					<HeroTitle className="-mr-[0.08em] text-[clamp(2.25rem,9vw,5rem)] font-medium leading-[0.95]">
						{"Altanbagana"}
					</HeroTitle>
				</div>

				<p
					data-reveal
					className="font-label flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground"
				>
					{ROLES.map((role, i) => (
						<span key={role} className="flex items-center gap-4">
							{i > 0 && <span aria-hidden className="sigil size-2" />}
							<span data-scramble={0.3 + i * 0.25}>{role}</span>
						</span>
					))}
				</p>

				<div data-reveal className="max-w-prose">
					<MarkdownContent document={summary} />
				</div>

				<div data-reveal className="flex flex-wrap items-center gap-3">
					{RESUME_URL && (
						<Link
							variant="solid"
							to={RESUME_URL}
							reloadDocument
							download="altanbagana-resume.pdf"
						>
							<HugeiconsIcon
								icon={Download01Icon}
								size={15}
								strokeWidth={2}
								aria-hidden
							/>
							{"résumé"}
						</Link>
					)}
					<Link variant="ghost" to={EMAIL.href} title={EMAIL.label}>
						<HugeiconsIcon
							icon={Mail01Icon}
							size={15}
							strokeWidth={2}
							aria-hidden
						/>
						{"email"}
					</Link>
					<span
						aria-hidden
						className="mx-1 hidden h-6 w-px bg-white/15 sm:block"
					/>
					{SOCIAL.map((c) => (
						<Link
							key={c.href}
							to={c.href}
							aria-label={c.label}
							title={c.label}
							variant="icon"
						>
							<BrandIcon icon={c.icon} className="size-4" />
						</Link>
					))}
				</div>
			</section>

			<SigilDivider />

			<section aria-labelledby="experience" className="flex flex-col gap-6">
				<SectionHeading index="01" id="experience">
					{"experience"}
				</SectionHeading>
				<Jobs />
			</section>

			<SigilDivider />

			<section aria-labelledby="abilities" className="flex flex-col gap-6">
				<SectionHeading index="02" id="abilities">
					{"abilities"}
				</SectionHeading>
				<Abilities />
			</section>
		</div>
	);
}
