import type { ErrorComponentProps } from "@tanstack/react-router";
import { Notice } from "@/components/notice";
import { Link } from "@/components/ui/link";

/** Shown when a route throws. Stack traces only in dev; in production they leak file paths and internals. */
export function RouteError({ error, reset }: ErrorComponentProps) {
	return (
		<Notice label="error" title="Something broke">
			{import.meta.env.DEV ? (
				<pre className="max-w-full overflow-x-auto whitespace-pre-wrap text-left text-xs text-destructive">
					{error instanceof Error ? error.stack : String(error)}
				</pre>
			) : (
				<p className="text-muted-foreground">
					{"This page failed to load. Try again, or head back home."}
				</p>
			)}
			<div className="mt-2 flex flex-wrap justify-center gap-3">
				<button type="button" onClick={reset} className="btn btn-primary">
					{"try again"}
				</button>
				<Link variant="ghost" to="/">
					{"home"}
				</Link>
			</div>
		</Notice>
	);
}
