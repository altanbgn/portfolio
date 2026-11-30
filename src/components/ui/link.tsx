import { createLink } from "@tanstack/react-router"
import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import { cn } from "@/lib/utils"

const linkVariants = cva("transition-colors", {
  variants: {
    variant: {
      default:
        "text-primary underline decoration-dashed underline-offset-4 hover:bg-primary hover:text-primary-foreground hover:no-underline",
      muted: "text-muted-foreground hover:text-foreground",
      solid: "bg-primary px-3 py-1.5 font-semibold text-primary-foreground hover:opacity-80",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function StyledAnchor({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"a"> & VariantProps<typeof linkVariants>) {
  const external = typeof props.href === "string" && /^https?:\/\//.test(props.href)

  return (
    <a
      data-slot="link"
      data-variant={variant}
      className={cn(linkVariants({ variant, className }))}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  )
}

/**
 * TanStack Router link with shadcn-style variants.
 * Internal routes: `<Link to="/blogs">`. External URLs (`https:`, `mailto:`)
 * also go in `to`, and `https` ones open in a new tab.
 */
const Link = createLink(StyledAnchor)

export { Link, linkVariants }
