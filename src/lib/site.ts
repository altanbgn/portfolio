/**
 * Site-wide identity used for SEO tags, the sitemap and structured data.
 *
 * `SITE_URL` is inlined at build time (see vite.config.ts): `VITE_SITE_URL` if
 * set, else Vercel's production domain, else localhost. Set `VITE_SITE_URL`
 * in the Vercel project if you use a custom domain that isn't the primary one.
 */
export const SITE_URL: string = (
	import.meta.env.VITE_SITE_URL as string
).replace(/\/$/, "");

export const SITE = {
	name: "altanbagana",
	author: "Altanbagana Erdene-Ochir",
	title: "Altanbagana Erdene-Ochir — software engineer & design engineer",
	description:
		"Altanbagana Erdene-Ochir is a senior software engineer, UI/UX designer and design engineer in Ulaanbaatar, Mongolia, building fintech backends, design systems and interfaces.",
	locale: "en_US",
	jobTitle: "Senior Software Engineer",
	sameAs: [
		"https://github.com/altanbgn",
		"https://www.instagram.com/kuja_amano",
		"https://www.linkedin.com/in/altanbgn",
	],
} as const;

/** Absolute URL for a site path, e.g. `absoluteUrl('/blogs')`. */
export function absoluteUrl(path = "/") {
	return new URL(path, `${SITE_URL}/`).toString();
}

type MetaTag = Record<string, string>;

/**
 * Title, description, canonical, Open Graph and Twitter tags for one page.
 * Child routes' tags with the same name/property replace the root's.
 */
export function seo({
	title,
	description,
	path,
	type = "website",
	extra = [],
}: {
	title: string;
	description: string;
	path: string;
	type?: "website" | "article" | "profile";
	extra?: MetaTag[];
}) {
	const url = absoluteUrl(path);
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:type", content: type },
			{ property: "og:url", content: url },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			...extra,
		],
		links: [{ rel: "canonical", href: url }],
	};
}

/** A JSON-LD `<script>` entry for a route's `head().scripts`. */
export function jsonLd(data: Record<string, unknown>) {
	return {
		type: "application/ld+json",
		// Escape `<` so content can never close the script tag.
		children: JSON.stringify({
			"@context": "https://schema.org",
			...data,
		}).replace(/</g, "\\u003c"),
	};
}

export const PERSON = {
	"@type": "Person",
	"@id": `${SITE_URL}/#person`,
	name: SITE.author,
	alternateName: "Altanbagana",
	url: `${SITE_URL}/`,
	jobTitle: SITE.jobTitle,
	worksFor: {
		"@type": "Organization",
		name: "AILAB",
		url: "https://ailab.mn/",
	},
	address: {
		"@type": "PostalAddress",
		addressLocality: "Ulaanbaatar",
		addressCountry: "MN",
	},
	sameAs: SITE.sameAs,
} as const;

const XML_ENTITIES: Record<string, string> = {
	"<": "&lt;",
	">": "&gt;",
	"&": "&amp;",
	"'": "&apos;",
	'"': "&quot;",
};

/** Escapes text for XML (sitemap, RSS). */
export function escapeXml(s: string) {
	return s.replace(/[<>&'"]/g, (c) => XML_ENTITIES[c] ?? c);
}
