import { type Spike, spikePath } from "./geometry";

/** One path per spike, tagged with its root point so it can grow out from there. */
export function Spikes({ spikes }: { spikes: Spike[] }) {
	return spikes.map((s) => (
		<path
			key={s.flat(2).join(",")}
			data-spike
			data-origin={`${s[0][0]} ${s[0][1]}`}
			d={spikePath(s)}
		/>
	));
}
