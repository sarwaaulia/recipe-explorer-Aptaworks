import { cn } from "../lib/utils";

interface RatingStarsProps {
	rating: number;
	className?: string;
}

export function RatingStars({ rating, className }: RatingStarsProps) {
	const rounded = Math.round(rating);
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1 text-[var(--color-saffron)]",
				className,
			)}
			aria-label={`Rated ${rating.toFixed(1)} out of 5`}
		>
			<span aria-hidden="true" className="tracking-tight">
				{"★".repeat(rounded)}
				<span className="text-black/20">{"★".repeat(5 - rounded)}</span>
			</span>
			<span className="text-xs font-medium text-black/60">
				{rating.toFixed(1)}
			</span>
		</span>
	);
}
