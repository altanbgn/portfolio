import { dateRange, type Job } from "@/lib/experience";

/** A role's start and end; "present" is lit in mako for the current role. */
export default function DateRange({ job }: { job: Job }) {
	if (job.end)
		return <span className="text-foreground/80">{dateRange(job)}</span>;
	return (
		<span className="text-foreground/80">
			{`${job.start} — `}
			<span className="text-secondary">{"present"}</span>
		</span>
	);
}
