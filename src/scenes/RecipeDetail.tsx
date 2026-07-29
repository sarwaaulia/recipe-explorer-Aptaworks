import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Recipe } from "../types/recipe";
import { fetchRecipeById } from "../api/recipeApi";
import { ApiError } from "../api/client";
import { useCustomRecipesStore } from "../state/useCustomRecipeStore";
import { useFavoritesStore } from "../state/useFavouriteRecipeStore";
import { useToastStore } from "../state/useToastStore";
import { RecipeDetail } from "../widgets/RecipeDetail";
import { ConfirmDialog } from "../components/DialogConfirmation";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";

function DetailSkeleton() {
	return (
		<div className="mx-auto max-w-3xl animate-pulse">
			<div className="skeleton mb-4 h-56 w-full rounded-xl sm:h-72" />
			<div className="skeleton h-7 w-2/3 rounded" />
			<div className="skeleton mt-3 h-4 w-1/3 rounded" />
			<div className="skeleton mt-6 h-20 w-full rounded-xl" />
		</div>
	);
}

export function RecipeDetailScene() {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const showToast = useToastStore((s) => s.showToast);
	const removeFavorite = useFavoritesStore((s) => s.removeFavorite);
	const customRecipe = useCustomRecipesStore((s) =>
		id ? s.getById(id) : undefined,
	);
	const deleteRecipe = useCustomRecipesStore((s) => s.deleteRecipe);

	const isCustomId = id?.startsWith("custom-");
	const [apiRecipe, setApiRecipe] = useState<Recipe | null>(null);
	const [isLoading, setIsLoading] = useState(!isCustomId);
	const [error, setError] = useState<string | null>(null);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [reloadToken, setReloadToken] = useState(0);

	useEffect(() => {
		if (isCustomId || !id) return;
		const controller = new AbortController();
		setIsLoading(true);
		setError(null);
		fetchRecipeById(Number(id), controller.signal)
			.then(setApiRecipe)
			.catch((err) => {
				if (err instanceof DOMException && err.name === "AbortError") return;
				setError(
					err instanceof ApiError
						? err.message
						: "Something went wrong loading this recipe.",
				);
			})
			.finally(() => setIsLoading(false));
		return () => controller.abort();
	}, [id, isCustomId, reloadToken]);

	const recipe = isCustomId ? customRecipe : apiRecipe;

	if (isLoading) return <DetailSkeleton />;
	if (!isCustomId && error)
		return (
			<ErrorState
				message={error}
				onRetry={() => setReloadToken((t) => t + 1)}
			/>
		);
	if (!recipe) {
		return (
			<EmptyState
				title="Recipe not found"
				description="This recipe may have been deleted, or the link is out of date."
			/>
		);
	}

	const safeRecipe = recipe;

	function handleDelete() {
		if (!id) return;
		deleteRecipe(id);
		removeFavorite(id);
		showToast(`Deleted "${safeRecipe.name}"`);
		navigate("/my-recipes");
	}

	return (
		<>
			<RecipeDetail
				recipe={recipe}
				onEdit={
					isCustomId ? () => navigate(`/my-recipes/${id}/edit`) : undefined
				}
				onDelete={isCustomId ? () => setConfirmOpen(true) : undefined}
			/>
			<ConfirmDialog
				open={confirmOpen}
				title="Delete this recipe?"
				description={`"${recipe.name}" will be permanently removed from your recipes.`}
				confirmLabel="Delete recipe"
				onConfirm={handleDelete}
				onCancel={() => setConfirmOpen(false)}
			/>
		</>
	);
}
