import { useEffect, useState } from "react";
import { useFavoritesStore } from "../state/useFavouriteRecipeStore";
import { useCustomRecipesStore } from "../state/useCustomRecipeStore";
import { fetchRecipeById } from "../api/recipeApi";
import type { Recipe } from "../types/recipe";
import { RecipeGrid } from "../widgets/RecipeGrid";
import { Link } from "react-router-dom";

export function FavoritesScene() {
	const favoriteIds = useFavoritesStore((s) => s.favoriteIds);
	const customRecipes = useCustomRecipesStore((s) => s.recipes);
	const [apiRecipes, setApiRecipes] = useState<Recipe[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [reloadToken, setReloadToken] = useState(0);

	const favoriteIdList = Array.from(favoriteIds);
	const apiFavoriteIds = favoriteIdList.filter(
		(id) => !id.startsWith("custom-"),
	);
	const customFavoriteRecipes = customRecipes.filter((r) =>
		favoriteIds.has(String(r.id)),
	);

	useEffect(() => {
		if (apiFavoriteIds.length === 0) {
			setApiRecipes([]);
			return;
		}
		const controller = new AbortController();
		setIsLoading(true);
		setError(null);
		Promise.all(
			apiFavoriteIds.map((id) =>
				fetchRecipeById(Number(id), controller.signal),
			),
		)
			.then(setApiRecipes)
			.catch((err) => {
				if (err instanceof DOMException && err.name === "AbortError") return;
				setError("Some favorite recipes could not be loaded.");
			})
			.finally(() => setIsLoading(false));
		return () => controller.abort();
	}, [favoriteIdList.join(","), reloadToken]);

	const recipes = [...customFavoriteRecipes, ...apiRecipes];

	return (
		<div>
			<div className="mb-6 flex items-end justify-between">
				<div>
					<h1 className="font-display text-2xl font-semibold">Favorites</h1>
					<p className="mt-1 text-sm text-black/60">
						Recipes you've marked with ♥, saved right here in your browser.
					</p>
				</div>
				{recipes.length > 0 && (
					<Link
						to="/"
						className="inline-flex items-center justify-center rounded-lg border border-[var(--color-line)] bg-white px-4 py-2 text-sm font-medium hover:bg-[#f3efe4]"
					>
						Find more recipes
					</Link>
				)}
			</div>

			<RecipeGrid
				recipes={recipes}
				isLoading={isLoading}
				error={error}
				onRetry={() => setReloadToken((t) => t + 1)}
				emptyTitle="No favorites yet"
				emptyDescription="Tap the heart on any recipe to save it here."
			/>
		</div>
	);
}
