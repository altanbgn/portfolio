import { useEffect, useState } from "react";

/**
 * Current time in `timeZone` as `HH:MM:SS`, ticking every second.
 * Null on the server and first render, so server and client HTML match.
 */
export function useClock(timeZone: string) {
	const [time, setTime] = useState<string | null>(null);
	useEffect(() => {
		const format = new Intl.DateTimeFormat("en-GB", {
			timeZone,
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false,
		});
		const tick = () => setTime(format.format(new Date()));
		tick();
		const id = window.setInterval(tick, 1000);
		return () => window.clearInterval(id);
	}, [timeZone]);
	return time;
}
