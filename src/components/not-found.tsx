import { Notice } from "@/components/notice";
import { Link } from "@/components/ui/link";

/** Shown for any address that doesn't match a route. */
export function NotFound() {
	return (
		<Notice label="404" title="Lost">
			<p className="text-muted-foreground">
				{"There's nothing at this address."}
			</p>
			<Link variant="solid" to="/" className="mt-2">
				{"return home"}
			</Link>
		</Notice>
	);
}
