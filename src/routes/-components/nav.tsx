import { Link } from "@tanstack/react-router";
import { NAV_ITEMS } from "@/lib/constants";
import { useReveal } from "@/lib/use-reveal";

/**
 * Main menu. A vertical list beside the content on desktop, a row across the
 * top on mobile. The current page gets the thorn pointer and a mako bar.
 */
export default function Nav() {
	const scope = useReveal<HTMLElement>();

	return (
		<nav
			ref={scope}
			aria-label="Main"
			className="flex items-center justify-between gap-6 md:sticky md:top-14 md:block md:self-start"
		>
			<Link
				data-reveal
				to="/"
				aria-label="Altanbagana, home"
				className="block select-none md:mb-10"
			>
				<span className="font-display chrome glint block text-3xl font-semibold uppercase leading-none">
					{"Altan"}
				</span>
				<span className="font-label mt-2 hidden items-center gap-2 text-muted-foreground md:flex">
					<span aria-hidden className="sigil size-2" />
					{"portfolio"}
				</span>
			</Link>

			<ul className="flex gap-1 md:flex-col md:border-l md:border-white/10">
				{NAV_ITEMS.map((item) => (
					<li key={item.to} data-reveal>
						<Link
							to={item.to}
							activeOptions={{ exact: item.exact }}
							className="group font-label relative flex items-center gap-2 px-3 py-2 text-muted-foreground transition-colors duration-150 select-none hover:text-foreground active:text-primary data-[status=active]:text-primary md:-ml-px md:border-l md:border-transparent md:pl-4 md:data-[status=active]:border-secondary"
						>
							<span aria-hidden className="hidden w-4 items-center md:flex">
								<span className="pointer invisible group-hover:visible group-data-[status=active]:visible" />
							</span>
							{item.label}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
