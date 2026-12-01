import { DISCIPLINES, STACK } from "@/lib/profile";

/** Skills as a status window: disciplines, then the stack as chips. */
export default function Abilities() {
	return (
		<div data-reveal className="panel">
			<div className="panel-title">{"disciplines"}</div>
			<dl className="flex flex-col px-5 pb-2">
				{DISCIPLINES.map(([name, description]) => (
					<div
						key={name}
						className="grid grid-cols-1 gap-1 border-b border-white/8 py-3.5 last:border-0 sm:grid-cols-[9rem_1fr] sm:gap-4"
					>
						<dt className="font-display text-lg font-bold uppercase leading-6 text-primary">
							{name}
						</dt>
						<dd className="text-foreground/80">{description}</dd>
					</div>
				))}
			</dl>
			<div className="panel-title pt-2">{"stack"}</div>
			<ul className="flex flex-wrap gap-2 px-5 pb-6">
				{STACK.map((item) => (
					<li key={item} className="chip">
						{item}
					</li>
				))}
			</ul>
		</div>
	);
}
