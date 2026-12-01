import type { ReactNode } from "react";

/** Centred message window for errors and missing pages. */
export function Notice({
	label,
	title,
	children,
}: {
	label: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="panel flex max-w-2xl flex-col items-center gap-5 px-6 py-16 text-center">
			<span aria-hidden className="sigil size-5" />
			<p className="font-label text-muted-foreground">{label}</p>
			<h1 className="font-display chrome text-4xl font-semibold uppercase leading-none">
				{title}
			</h1>
			{children}
		</div>
	);
}
