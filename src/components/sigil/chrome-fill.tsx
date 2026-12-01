/** Polished-silver gradient for sigil fills and strokes; reference it as `url(#id)`. */
export function ChromeFill({ id }: { id: string }) {
	return (
		<defs>
			<linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
				<stop offset="0" stopColor="#ffffff" />
				<stop offset="0.45" stopColor="#8c8f99" />
				<stop offset="0.52" stopColor="#4b4d55" />
				<stop offset="0.6" stopColor="#f6f7fa" />
				<stop offset="1" stopColor="#9ea1aa" />
			</linearGradient>
		</defs>
	);
}
