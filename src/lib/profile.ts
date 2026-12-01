import { siGithub, siInstagram, siProtonmail } from "simple-icons";
import type { BrandGlyph } from "@/components/ui/brand-icon";
import { siLinkedin } from "@/components/ui/brand-icons";

/** First PDF in /static, served from the site root; null when there isn't one. */
const resumeFiles = Object.keys(import.meta.glob("/static/*.pdf"));
export const RESUME_URL: string | null =
	resumeFiles[0]?.replace(/^\/static/, "") ?? null;

export const ROLES = ["software engineer", "ui/ux designer", "design engineer"];

export type Contact = { label: string; href: string; icon: BrandGlyph };

export const EMAIL: Contact = {
	label: "altanbagana@protonmail.com",
	href: "mailto:altanbagana@protonmail.com",
	icon: siProtonmail,
};

export const SOCIAL: Contact[] = [
	{
		label: "github.com/altanbgn",
		href: "https://github.com/altanbgn",
		icon: siGithub,
	},
	{
		label: "instagram.com/kuja_amano",
		href: "https://www.instagram.com/kuja_amano",
		icon: siInstagram,
	},
	{
		label: "linkedin.com/in/altanbgn",
		href: "https://www.linkedin.com/in/altanbgn",
		icon: siLinkedin,
	},
];

/** What I do, one line each. */
export const DISCIPLINES: [name: string, description: string][] = [
	["architect", "service boundaries and data flow for fintech backends"],
	["engineer", "full stack, from the interface down to systems code"],
	["design", "interfaces, design systems and dashboards"],
];

export const STACK = [
	"typescript",
	"go",
	"rust",
	"java",
	"react",
	"tanstack",
	"gcp",
];
