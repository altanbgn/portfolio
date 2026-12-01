import { useRouterState } from "@tanstack/react-router";
import { useClock } from "@/lib/use-clock";
import { useScrollProgress } from "@/lib/use-scroll-progress";

/** Where the clock is set. Change both together. */
const TIME_ZONE = "Asia/Ulaanbaatar";
const TIME_ZONE_LABEL = "UB";

/** Readable name for the current page, e.g. `about` or `blogs / ai-madness`. */
function locationLabel(pathname: string) {
	const parts = pathname.split("/").filter(Boolean);
	return parts.length === 0 ? "about" : parts.join(" / ");
}

/**
 * Bottom bar: where you are, how far down the page you are (a mako line
 * along the top edge, plus a percentage), and the local time. Pads itself
 * clear of the home indicator on notched phones.
 */
export default function StatusBar() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const time = useClock(TIME_ZONE);
	const { bar, label } = useScrollProgress();

	return (
		<footer className="font-label sticky bottom-0 z-40 flex items-stretch bg-[#0b0c0d]/92 pb-[env(safe-area-inset-bottom)] text-muted-foreground backdrop-blur-sm">
			<span aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/10">
				<span
					ref={bar}
					className="block h-full bg-secondary shadow-[0_0_6px_var(--mako)]"
				/>
			</span>
			<span className="flex h-9 min-w-0 items-center gap-2.5 truncate px-4">
				<span aria-hidden className="sigil size-2.5" />
				<span className="truncate text-foreground">
					{locationLabel(pathname)}
				</span>
			</span>
			<span
				ref={label}
				aria-hidden
				className="ml-auto hidden w-14 items-center justify-end px-3 tabular-nums sm:flex"
			>
				{"0%"}
			</span>
			<span className="flex items-center gap-2 border-l border-white/10 px-4 tabular-nums">
				{TIME_ZONE_LABEL}
				<time className="text-foreground">{time ?? "--:--:--"}</time>
			</span>
		</footer>
	);
}
