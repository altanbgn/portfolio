import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createRouter } from "@tanstack/react-router";
import { Link } from "./components/ui/link";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	const router = createRouter({
		routeTree,
		defaultPreload: "intent",
		// Stack traces only in dev; in production they leak file paths and internals.
		defaultErrorComponent: (err) =>
			import.meta.env.DEV ? (
				<pre className="whitespace-pre-wrap text-destructive">
					{err.error instanceof Error ? err.error.stack : String(err.error)}
				</pre>
			) : (
				<p className="text-destructive">
					{"segmentation fault: something went wrong"}
				</p>
			),
		defaultNotFoundComponent: () => (
			<div className="flex flex-col gap-4">
				<p className="text-destructive">{"zsh: no such file or directory"}</p>
				<Link to="/" className="inline-flex items-center gap-2 self-start">
					<HugeiconsIcon
						icon={ArrowRight02Icon}
						size={16}
						strokeWidth={2}
						aria-hidden
					/>
					{"cd ~"}
				</Link>
			</div>
		),
		scrollRestoration: true,
	});

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
