import { Link } from "react-router-dom";
import type { Recipe } from "../types/recipe";
import { ImageWithFallback } from "../components/ImageFallback";
import { RatingStars } from "../components/RatingStar";
import { Badge } from "../components/Badge";
import { FavoriteButton } from "../components/FavouriteButton";
import { formatMinutes } from "../lib/utils";

interface RecipeCardProps {
	recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
	const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

	return (
		<Link
			to={`/recipes/${recipe.id}`}
			className="card-fold group flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-card)] transition-shadow hover:shadow-md"
		>
			<div className="relative h-40 w-full shrink-0">
				<ImageWithFallback
					src={recipe.image}
					alt={recipe.name}
					className="h-full w-full object-cover"
				/>
				<FavoriteButton
					id={recipe.id}
					name={recipe.name}
					className="absolute right-2 top-2"
				/>
				{recipe.isCustom && (
					<Badge
						tone="basil"
						className="absolute left-2 top-2 bg-[var(--color-basil)] text-white"
					>
						My recipe
					</Badge>
				)}
			</div>

			<div className="flex flex-1 flex-col gap-2 p-4">
				<h3 className="font-display text-base font-semibold leading-snug group-hover:text-[var(--color-basil-dark)]">
					{recipe.name}
				</h3>
				<div className="flex items-center justify-between text-xs text-black/60">
					<span>{recipe.cuisine}</span>
					<span>{formatMinutes(totalTime)}</span>
				</div>
				<RatingStars rating={recipe.rating} />
				<div className="mt-auto flex flex-wrap gap-1.5 pt-1">
					<Badge tone="neutral">{recipe.difficulty}</Badge>
					{recipe.tags.slice(0, 2).map((tag) => (
						<Badge key={tag} tone="saffron">
							{tag}
						</Badge>
					))}
				</div>
			</div>
		</Link>
	);
}
