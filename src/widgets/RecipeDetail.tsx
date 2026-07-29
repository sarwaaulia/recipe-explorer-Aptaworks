import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { Recipe } from "../types/recipe";
import { ImageWithFallback } from "../components/ImageFallback";
import { RatingStars } from "../components/RatingStar";
import { Badge } from "../components/Badge";
import { FavoriteButton } from "../components/FavouriteButton";
import { Button } from "../components/Button";
import { formatMinutes } from "../lib/utils";

interface RecipeDetailProps {
	recipe: Recipe;
	onEdit?: () => void;
	onDelete?: () => void;
}

export function RecipeDetail({ recipe, onEdit, onDelete }: RecipeDetailProps) {
	return (
		<article className="mx-auto max-w-3xl">
			<Link
				to="/"
				className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-basil-dark)] hover:underline"
			>
				← Back to recipes
			</Link>

			<div className="relative h-56 w-full overflow-hidden rounded-xl sm:h-72">
				<ImageWithFallback
					src={recipe.image}
					alt={recipe.name}
					className="h-full w-full object-cover"
				/>
				<FavoriteButton
					id={recipe.id}
					name={recipe.name}
					className="absolute right-3 top-3"
				/>
			</div>

			<div className="mt-5 flex flex-wrap items-start justify-between gap-3">
				<div>
					<h1 className="font-display text-2xl font-semibold sm:text-3xl">
						{recipe.name}
					</h1>
					<p className="mt-1 text-sm text-black/60">{recipe.cuisine} cuisine</p>
				</div>
				{recipe.isCustom && (onEdit || onDelete) && (
					<div className="flex gap-2">
						{onEdit && (
							<Button variant="secondary" onClick={onEdit}>
								Edit
							</Button>
						)}
						{onDelete && (
							<Button variant="danger" onClick={onDelete}>
								Delete
							</Button>
						)}
					</div>
				)}
			</div>

			<div className="mt-4 flex flex-wrap gap-2">
				<Badge tone="neutral">{recipe.difficulty}</Badge>
				{recipe.mealType.map((m) => (
					<Badge key={m} tone="basil">
						{m}
					</Badge>
				))}
				{recipe.tags.map((t) => (
					<Badge key={t} tone="saffron">
						{t}
					</Badge>
				))}
			</div>

			<dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[var(--color-line)] bg-white p-4 sm:grid-cols-4">
				<Stat label="Rating">
					<RatingStars rating={recipe.rating} />
				</Stat>
				<Stat label="Prep time" value={formatMinutes(recipe.prepTimeMinutes)} />
				<Stat label="Cook time" value={formatMinutes(recipe.cookTimeMinutes)} />
				<Stat label="Servings" value={String(recipe.servings)} />
			</dl>

			<div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-[1fr_1.4fr]">
				<section>
					<h2 className="font-display text-lg font-semibold">Ingredients</h2>
					<ul className="mt-3 flex flex-col gap-2 text-sm">
						{recipe.ingredients.map((ingredient, i) => (
							<li key={i} className="flex items-start gap-2">
								<span
									aria-hidden="true"
									className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-basil)]"
								/>
								{ingredient}
							</li>
						))}
					</ul>
				</section>

				<section>
					<h2 className="font-display text-lg font-semibold">Instructions</h2>
					<ol className="mt-3 flex flex-col gap-3 text-sm">
						{recipe.instructions.map((step, i) => (
							<li key={i} className="flex gap-3">
								<span
									aria-hidden="true"
									className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-basil)]/10 text-xs font-semibold text-[var(--color-basil-dark)]"
								>
									{i + 1}
								</span>
								<span className="pt-0.5">{step}</span>
							</li>
						))}
					</ol>
				</section>
			</div>
		</article>
	);
}

function Stat({
	label,
	value,
	children,
}: {
	label: string;
	value?: string;
	children?: ReactNode;
}) {
	return (
		<div>
			<dt className="text-xs font-medium uppercase tracking-wide text-black/40">
				{label}
			</dt>
			<dd className="mt-0.5 text-sm font-medium">{children ?? value}</dd>
		</div>
	);
}
