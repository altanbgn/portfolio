import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { linkVariants } from "./link-variants";

/** An <a> with the link variants applied; `https` links open in a new tab. */
export function StyledAnchor({
	className,
	variant = "default",
	...props
}: ComponentProps<"a"> & VariantProps<typeof linkVariants>) {
	const external =
		typeof props.href === "string" && /^https?:\/\//.test(props.href);

	return (
		<a
			data-slot="link"
			data-variant={variant}
			className={cn(linkVariants({ variant, className }))}
			{...(external && { target: "_blank", rel: "noopener noreferrer" })}
			{...props}
		/>
	);
}
