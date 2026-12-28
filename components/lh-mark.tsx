/**
 * LhMark — the app mark, inlined as JSX so it rides along with the components
 * (no network fetch, crisp at any size).
 *
 * This fork runs as Noema, so the mark is Noema's: an N of folded paper strips
 * through four points (a drawing of the picture the app icons are made from,
 * the noema repository's assets/icons/icon.png, without its tile). The strips
 * keep their colors in both themes; the blue is lighter than the picture's, to
 * stand out from the dark sidebar. The viewBox is cropped to the drawing:
 * sizing and padding are the consumer's job.
 *
 * Replaces the "LH" wordmark text in the sidebar band (also the traffic-light
 * gutter's resident in the merged desktop chrome).
 */
export function LhMark({ className = "" }: { className?: string }) {
	return (
		<svg viewBox="152 152 720 720" className={className} aria-hidden="true">
			{/* Each side strip is a dark fold with the lit half over it. */}
			<path d="M160 260H361V760A100.5 100.5 0 0 1 160 760Z" fill="#294558" />
			<path d="M160 260 361 760A100.5 100.5 0 0 1 160 760Z" fill="#416986" />
			<path d="M662 760V260A100.5 100.5 0 0 1 863 260V760Z" fill="#a87539" />
			<path d="M662 260A100.5 100.5 0 0 1 863 260V760Z" fill="#d9a569" />
			{/* The diagonal: the clay half ends round at the bottom, the sage half at
			    the top. The clay reaches under the sage, so no gap shows between. */}
			<g fill="#c87a5b">
				<circle cx="762.5" cy="760" r="100.5" />
				<path d="M341 199 833.5 689 682 821 400 500Z" />
			</g>
			<g fill="#7f9c86">
				<circle cx="260.5" cy="260" r="100.5" />
				<path d="M189.5 331 682 821 341 199Z" />
			</g>
			<g fill="#f3e9d8">
				<circle cx="260.5" cy="260" r="62" />
				<circle cx="762.5" cy="260" r="62" />
				<circle cx="260.5" cy="760" r="62" />
				<circle cx="762.5" cy="760" r="62" />
			</g>
		</svg>
	);
}
