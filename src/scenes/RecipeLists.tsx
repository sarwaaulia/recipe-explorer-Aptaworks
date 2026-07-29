import { useRecipeQueryParams } from "../hooks/useQueryParams";
import { useRecipesQuery } from "../hooks/useRecipesQuery";
import { useFilterOptions } from "../hooks/useFilterOptions";
import { SearchBar } from "../widgets/SearchBar";
import { RecipeFilters } from "../widgets/RecipeFilters";
import { RecipeGrid } from "../widgets/RecipeGrid";
import { Pagination } from "../components/Pagination";

export function RecipeListScene() {
	const { query, setQuery } = useRecipeQueryParams();
	const { recipes, total, isLoading, error, reload } = useRecipesQuery(query);
	const { tags, mealTypes } = useFilterOptions();

	const hasActiveFilters = Boolean(
		query.q || query.tag !== "all" || query.mealType !== "all",
	);

	return (
		<div>
			<div className="mb-6 flex flex-col gap-3">
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
					<SearchBar value={query.q} onChange={(q) => setQuery({ q })} />
				</div>
				<RecipeFilters
					query={query}
					tags={tags}
					mealTypes={mealTypes}
					onChange={setQuery}
				/>
			</div>

			{!isLoading && !error && (
				<p className="mb-4 text-sm text-black/50">
					{total} recipe{total === 1 ? "" : "s"} found
				</p>
			)}

			<RecipeGrid
				recipes={recipes}
				isLoading={isLoading}
				error={error}
				onRetry={reload}
				emptyTitle="No recipes found"
				emptyDescription={
					hasActiveFilters
						? "Try a different search term, or clear your filters to see everything."
						: "The recipe service has nothing to show right now."
				}
			/>

			{!isLoading && !error && (
				<Pagination
					page={query.page}
					limit={query.limit}
					total={total}
					onPageChange={(page) => setQuery({ page })}
				/>
			)}
		</div>
	);
}
