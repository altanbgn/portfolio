import { createLink } from "@tanstack/react-router";
import { StyledAnchor } from "./styled-anchor";

/**
 * TanStack Router link with the site's variants (see link-variants.ts).
 * Internal routes: `<Link to="/blogs">`. External URLs (`https:`, `mailto:`)
 * also go in `to`, and `https` ones open in a new tab.
 */
export const Link = createLink(StyledAnchor);
