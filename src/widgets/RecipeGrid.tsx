import type { Recipe } from "../types/recipe";
import { RecipeCard } from "./RecipeCard";
import { RecipeGridSkeleton } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";

interface RecipeGridProps {
	recipes: Recipe[];
	isLoading: boolean;
	error: string | null;
	onRetry?: () => void;
	emptyTitle?: string;
	emptyDescription?: string;
}

export function RecipeGrid({
	recipes,
	isLoading,
	error,
	onRetry,
	emptyTitle = "No recipes found",
	emptyDescription = "Try a different search term or clear your filters.",
}: RecipeGridProps) {
	if (isLoading) return <RecipeGridSkeleton />;
	if (error) return <ErrorState message={error} onRetry={onRetry} />;
	if (recipes.length === 0)
		return <EmptyState title={emptyTitle} description={emptyDescription} />;

	return (
		<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{recipes.map((recipe) => (
				<RecipeCard key={recipe.id} recipe={recipe} />
			))}
		</div>
	);
}
