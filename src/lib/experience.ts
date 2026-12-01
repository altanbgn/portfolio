/** Work history, newest first. Dates are `MM/YYYY`. */

export type Job = {
	company: string;
	url?: string;
	role: string;
	/** MM/YYYY */
	start: string;
	/** MM/YYYY, or omit for current */
	end?: string;
	highlights: string[];
};

export const EXPERIENCE: Job[] = [
	{
		company: "AILAB",
		url: "https://ailab.mn/",
		role: "Senior Software Engineer",
		start: "09/2025",
		highlights: [
			"Built the company’s internal component library and its docs site, and open-sourced it (ailab-core/uilab)",
			"Built a core banking web application for NBFIs",
			"Building and maintaining the car loan service in Go for the Pocket NBFI app",
		],
	},
	{
		company: "AILAB",
		url: "https://ailab.mn/",
		role: "Full Stack Developer",
		start: "08/2024",
		end: "09/2025",
		highlights: [
			"Maintained and developed Pocket’s finance-heavy Java backend: loans, BNPL and more",
			"Designed and built the admin dashboard with SolidJS and shadcn (Radix primitives)",
			"Built the backend for Pocket’s new auto loan and auto collateral loan feature",
		],
	},
	{
		company: "GOBI Cashmere",
		url: "https://www.gobicashmere.com/",
		role: "Full Stack Developer",
		start: "05/2023",
		end: "06/2024",
		highlights: [
			"Led a team building a Shopify app for custom discount calculations in TypeScript and Rust",
			"Cleaned up the cart codebase on gobicashmere.com: LCP 40% faster",
			"Implemented and improved the server architecture on Netlify",
			"Led the technical side of SEO implementation and optimisation",
		],
	},
	{
		company: "erxes Inc",
		url: "https://erxes.io/",
		role: "Full Stack Developer",
		start: "04/2022",
		end: "05/2023",
		highlights: [
			"Built a client-requested discount calculation plugin for erxes XOS, frontend and backend, with TypeScript, MongoDB, RabbitMQ and Redis",
			"Worked on the frontend of several erxes XOS plugins and features, including Chat, Go To Search and Properties",
		],
	},
	{
		company: "ad-dice Co., Ltd",
		role: "Front End Developer & Designer",
		start: "12/2020",
		end: "03/2022",
		highlights: [
			"Designed and built the web (React), iOS and watchOS (Swift) apps for a health monitoring platform for hospitals",
			"Maintained the frontend and its connection to the backend",
		],
	},
	{
		company: "Nomadic Bear Games LLC",
		role: "Intern",
		start: "08/2018",
		end: "06/2019",
		highlights: [
			"Learned web fundamentals: REST APIs, React, Express, NestJS, Next.js, MongoDB",
			"Designed and built a single-page app for a game development competition run by the company",
		],
	},
];

/** Parses `MM/YYYY` into a month index. */
function toMonths(date: string) {
	const [month, year] = date.split("/").map(Number);
	return year * 12 + (month - 1);
}

/** First and last month of a role. A role without an end date runs to this month. */
function span(job: Job): [first: number, last: number] {
	const now = new Date();
	const last = job.end
		? toMonths(job.end)
		: now.getFullYear() * 12 + now.getMonth();
	return [toMonths(job.start), last];
}

/**
 * Length of a role, counting both the first and last month (as LinkedIn does),
 * e.g. `1y 3m`.
 */
export function duration(job: Job) {
	const [first, last] = span(job);
	const total = Math.max(1, last - first + 1);
	const years = Math.floor(total / 12);
	const months = total % 12;
	return [years && `${years}y`, months && `${months}m`]
		.filter(Boolean)
		.join(" ");
}

/** `MM/YYYY — MM/YYYY` or `MM/YYYY — present`. */
export function dateRange(job: Job) {
	return `${job.start} — ${job.end ?? "present"}`;
}
