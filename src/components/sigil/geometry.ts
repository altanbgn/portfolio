/**
 * Geometry for the cybersigil pieces. Everything is built from "spikes":
 * crescent-shaped tapered strokes along a quadratic curve. The right half is
 * described here and mirrored to make the left.
 */

export type Point = [x: number, y: number];
/** A tapered stroke: start, curve control, tip, and its widest half-width. */
export type Spike = [from: Point, control: Point, to: Point, width: number];

/** Crescent-shaped path for one spike: thick in the middle, sharp at both ends. */
export function spikePath([[x0, y0], [cx, cy], [x1, y1], w]: Spike) {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy) || 1;
	const [nx, ny] = [(-dy / len) * w, (dx / len) * w];
	return `M${x0} ${y0}Q${cx + nx} ${cy + ny} ${x1} ${y1}Q${cx - nx} ${cy - ny} ${x0} ${y0}Z`;
}

/** The same spike reflected across the vertical axis. */
function mirror([[x0, y0], [cx, cy], [x1, y1], w]: Spike): Spike {
	return [[-x0, y0], [-cx, cy], [-x1, y1], w];
}

/** Lies entirely on the centre line, so its mirror image would be itself. */
const onAxis = ([from, control, to]: Spike) =>
	from[0] === 0 && control[0] === 0 && to[0] === 0;

/** Both halves, right then left, keeping their order so they animate in pairs. */
function symmetric(spikes: Spike[]) {
	return spikes.flatMap((s) => (onAxis(s) ? [s] : [s, mirror(s)]));
}

/** Small four-point star centred on x, y. */
export function star(x: number, y: number, r: number) {
	const k = r * 0.18;
	return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`;
}

/* ---------- hero piece: 320x400 box centred on 0,0 ---------- */

/** Point on a quadratic curve at t. */
function onCurve([[x0, y0], [cx, cy], [x1, y1]]: Spike, t: number): Point {
	const u = 1 - t;
	return [
		u * u * x0 + 2 * u * t * cx + t * t * x1,
		u * u * y0 + 2 * u * t * cy + t * t * y1,
	];
}

/** Unit tangent of a quadratic curve at t. */
function tangent([[x0, y0], [cx, cy], [x1, y1]]: Spike, t: number): Point {
	const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
	const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
	const len = Math.hypot(dx, dy) || 1;
	return [dx / len, dy / len];
}

const round = (n: number) => Math.round(n * 10) / 10;

/**
 * Thorns along a wing: at each t, a barb leaves the wing at `angle` degrees
 * off its direction, alternating sides, getting shorter toward the tip, and
 * curling slightly back toward the wing.
 */
function barbs(wing: Spike, ts: number[], length: number, angle = 38): Spike[] {
	return ts.map((t, i) => {
		const [px, py] = onCurve(wing, t);
		const [tx, ty] = tangent(wing, t);
		const side = i % 2 === 0 ? 1 : -1;
		const a = ((angle * Math.PI) / 180) * side;
		const [dx, dy] = [
			tx * Math.cos(a) - ty * Math.sin(a),
			tx * Math.sin(a) + ty * Math.cos(a),
		];
		const len = length * (1 - t * 0.55);
		const curl = len * 0.22 * -side;
		const to: Point = [round(px + dx * len), round(py + dy * len)];
		const control: Point = [
			round(px + dx * len * 0.5 - dy * curl),
			round(py + dy * len * 0.5 + dx * curl),
		];
		return [[round(px), round(py)], control, to, Math.max(0.7, wing[3] * 0.42)];
	});
}

/** A hook curling back off the end of a wing. */
function curl(wing: Spike, length: number, turn = 1): Spike {
	const [x, y] = wing[2];
	const [tx, ty] = tangent(wing, 1);
	// Rotate the tip direction by ~150° so it hooks back on itself.
	const a = ((150 * Math.PI) / 180) * turn;
	const [dx, dy] = [
		tx * Math.cos(a) - ty * Math.sin(a),
		tx * Math.sin(a) + ty * Math.cos(a),
	];
	const control: Point = [
		round(x + tx * length * 0.6),
		round(y + ty * length * 0.6),
	];
	return [
		[x, y],
		control,
		[round(x + dx * length), round(y + dy * length)],
		Math.max(0.7, wing[3] * 0.35),
	];
}

/** Right-half wings, largest first. */
const WINGS: Spike[] = [
	[[0, -44], [92, -86], [142, -188], 4.6], // upper
	[[0, 8], [112, -4], [158, 62], 4.2], // middle
	[[0, 62], [62, 122], [86, 196], 3.6], // lower
	[[0, -86], [52, -74], [104, -116], 2.8], // upper inner
	[[0, 30], [72, 40], [112, 104], 2.6], // lower inner
	[[0, -124], [30, -144], [40, -192], 2.4], // crown
	[[0, 124], [22, 152], [26, 196], 2], // tail
];
const [UPPER, MIDDLE, LOWER, UPPER_INNER, LOWER_INNER, CROWN, TAIL] = WINGS;

export const HERO_SPIKES: Spike[] = symmetric([
	...WINGS,
	// Halo: three nested crescents forming rings around the core
	[[0, -56], [76, 0], [0, 56], 2.6],
	[[0, -72], [98, 0], [0, 72], 1.2],
	[[0, -42], [56, 0], [0, 42], 0.8],
	// Thorns along every wing
	...barbs(UPPER, [0.28, 0.44, 0.6, 0.74, 0.86], 46),
	...barbs(MIDDLE, [0.3, 0.46, 0.62, 0.78], 42),
	...barbs(LOWER, [0.3, 0.5, 0.68, 0.84], 36),
	...barbs(UPPER_INNER, [0.4, 0.65, 0.85], 24),
	...barbs(LOWER_INNER, [0.4, 0.65, 0.85], 24),
	...barbs(CROWN, [0.45, 0.75], 18, 32),
	...barbs(TAIL, [0.5, 0.8], 14, 32),
	// Hooks off the wing tips
	curl(UPPER, 26),
	curl(MIDDLE, 24, -1),
	curl(LOWER, 20),
	curl(UPPER_INNER, 14),
	curl(LOWER_INNER, 14, -1),
	// Cross-bar through the spine
	[[0, -98], [26, -96], [44, -104], 2],
	[[0, 96], [24, 98], [38, 106], 1.6],
]);
export const HERO_SPINE: Spike = [[0, -198], [0, 0], [0, 198], 6];

const STAR_POINTS: [x: number, y: number, r: number][] = [
	[0, -112, 7],
	[0, 112, 7],
	[96, -40, 5],
	[96, 40, 5],
	[62, -150, 4],
	[132, 2, 4],
	[52, 162, 4],
	[118, -128, 3],
	[124, 120, 3],
];
/**
 * Stars around the core, mirrored in pairs. The core star itself is drawn
 * as a separate element by <Sigil> so its rotation can run on the GPU.
 */
export const HERO_STARS: [x: number, y: number, r: number][] =
	STAR_POINTS.flatMap(([x, y, r]): [number, number, number][] =>
		x === 0
			? [[x, y, r]]
			: [
					[x, y, r],
					[-x, y, r],
				],
	);

/** Hairline tracery, one path each so they can be drawn on. */
export const HERO_HAIRLINES = [
	"M0 -132Q62 -104 94 -32",
	"M0 -132Q-62 -104 -94 -32",
	"M0 104Q72 92 106 14",
	"M0 104Q-72 92 -106 14",
	"M-122 -164Q0 -128 122 -164",
	"M-74 182Q0 156 74 182",
	"M-150 -40Q-170 0 -150 40",
	"M150 -40Q170 0 150 40",
	"M-40 -176Q0 -160 40 -176",
];

/* ---------- divider: 400x40 box centred on 0,0 ---------- */

export const DIVIDER_SPIKES: Spike[] = symmetric([
	[[6, 0], [110, 0], [196, 0], 1.3],
	[[8, 0], [30, -10], [52, -17], 1.5],
	[[8, 0], [30, 10], [52, 17], 1.5],
	[[40, 0], [70, -6], [90, -14], 1],
	[[40, 0], [70, 6], [90, 14], 1],
	[[100, 0], [120, -4], [134, -11], 0.8],
	[[100, 0], [120, 4], [134, 11], 0.8],
	[[90, -14], [98, -18], [96, -8], 0.6],
	[[90, 14], [98, 18], [96, 8], 0.6],
]);
export const DIVIDER_SPINE: Spike = [[0, -19], [0, 0], [0, 19], 1.4];
