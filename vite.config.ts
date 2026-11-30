import { defineConfig } from "vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

// Canonical origin for SEO tags and the sitemap (see src/lib/site.ts).
const SITE_URL =
	process.env.VITE_SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: "http://localhost:3000");

// Sent with every response. Scripts/styles need 'unsafe-inline' because
// TanStack Start inlines its hydration data; everything else is locked down.
const CONTENT_SECURITY_POLICY = [
	"default-src 'self'",
	"script-src 'self' 'unsafe-inline'",
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data:",
	"font-src 'self' data:",
	"connect-src 'self'",
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = {
	"Content-Security-Policy": CONTENT_SECURITY_POLICY,
	"Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
	"X-Content-Type-Options": "nosniff",
	"X-Frame-Options": "DENY",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Permissions-Policy":
		"camera=(), microphone=(), geolocation=(), interest-cohort=()",
	"Cross-Origin-Opener-Policy": "same-origin",
};

const config = defineConfig({
	// Files in /static are served as-is from the site root (e.g. /resume.pdf).
	// Vite serves them in dev; Nitro copies them into the production build.
	publicDir: "static",
	resolve: { tsconfigPaths: true },
	define: {
		"import.meta.env.VITE_SITE_URL": JSON.stringify(SITE_URL),
	},
	plugins: [
		devtools(),
		nitro({
			publicAssets: [{ dir: "static", baseURL: "/" }],
			routeRules: { "/**": { headers: SECURITY_HEADERS } },
		}),
		tailwindcss(),
		tanstackStart(),
		viteReact(),
	],
});

export default config;
