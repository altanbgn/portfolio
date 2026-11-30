import { Link } from "@tanstack/react-router";
import { Link as UiLink } from "@/components/ui/link";
import { NAV_ITEMS } from "@/lib/constants";
import { useReveal } from "@/lib/use-reveal";
import { openHelp } from "./vim";

export default function Nav() {
  const scope = useReveal<HTMLElement>();

  return (
    <nav ref={scope} aria-label="Main" className="md:sticky md:top-16">
      <UiLink data-reveal variant="muted" className="mb-8 block" to="/">
        <span className="text-primary">{"~/"}</span>
        {"altanbagana"}
      </UiLink>
      <ul className="flex gap-6 md:flex-col md:gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.to} data-reveal>
            <Link
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="group flex items-center gap-2 py-0.5 text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary"
            >
              <span
                aria-hidden
                className="hidden w-3 group-data-[status=active]:inline md:inline"
              >
                <span className="invisible group-data-[status=active]:visible">
                  {">"}
                </span>
              </span>
              <span
                aria-hidden
                className="text-xs opacity-60"
              >{`[${item.key}]`}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <button
        data-reveal
        type="button"
        onClick={openHelp}
        className="mt-8 hidden items-center gap-2 py-0.5 text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <span aria-hidden className="w-3" />
        <span aria-hidden className="text-xs opacity-60">
          {"[?]"}
        </span>
        <span>{"keys"}</span>
      </button>
    </nav>
  );
}
