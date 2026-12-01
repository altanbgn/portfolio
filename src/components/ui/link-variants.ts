import { cva } from "class-variance-authority";

/** Looks for <Link>: inline text, quiet nav text, and the three button styles. */
export const linkVariants = cva("", {
	variants: {
		variant: {
			/** Inline text link: silver with a thin underline that turns mako on hover. */
			default:
				"text-primary underline decoration-white/30 decoration-1 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-secondary",
			/** Quiet navigation text. */
			muted:
				"text-muted-foreground transition-colors duration-150 hover:text-foreground",
			/** Main call to action: solid brushed silver, cut corners. */
			solid: "btn btn-primary",
			/** Secondary action: dark window with a silver edge. */
			ghost: "btn btn-ghost",
			/** Square icon button in the ghost style. */
			icon: "btn btn-ghost size-10 p-0! text-muted-foreground hover:text-primary",
		},
	},
	defaultVariants: {
		variant: "default",
	},
});
