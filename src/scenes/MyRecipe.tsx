import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCustomRecipesStore } from "../state/useCustomRecipeStore";
import { RecipeGrid } from "../widgets/RecipeGrid";
import { SearchBar } from "../widgets/SearchBar";
import { Select } from "../components/Select";
import { sortRecipes } from "../lib/utils";
import type { SortDirection, SortField } from "../types/recipe";

export function MyRecipesScene() {
	const recipes = useCustomRecipesStore((s) => s.recipes);
	const [search, setSearch] = useState("");
	const [sortBy, setSortBy] = useState<SortField>("name");
	const [sortDir, setSortDir] = useState<SortDirection>("asc");

	const filtered = useMemo(() => {
		const term = search.trim().toLowerCase();
		const matches = term
			? recipes.filter((r) => r.name.toLowerCase().includes(term))
			: recipes;
		return sortRecipes(matches, sortBy, sortDir);
	}, [recipes, search, sortBy, sortDir]);

	return (
		<div>
			<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1 className="font-display text-2xl font-semibold">My recipes</h1>
					<p className="mt-1 text-sm text-black/60">
						Recipes you've created yourself.
					</p>
				</div>
				<Link
					to="/my-recipes/new"
					className="inline-flex items-center justify-center rounded-lg bg-[var(--color-basil)] px-4 py-2 text-sm font-medium text-black hover:bg-[var(--color-basil-dark)]"
				>
					+ New recipe
				</Link>
			</div>

			<div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
				<SearchBar
					value={search}
					onChange={setSearch}
					placeholder="Search your recipes…"
				/>
				<div className="flex gap-2">
					<Select
						label="Sort by"
						hideLabel
						value={sortBy}
						onChange={(e) => setSortBy(e.target.value as SortField)}
						options={[
							{ value: "name", label: "Name" },
							{ value: "rating", label: "Rating" },
							{ value: "prepTimeMinutes", label: "Prep time" },
							{ value: "cookTimeMinutes", label: "Cook time" },
						]}
					/>
					<Select
						label="Sort direction"
						hideLabel
						value={sortDir}
						onChange={(e) => setSortDir(e.target.value as SortDirection)}
						options={[
							{ value: "asc", label: "Ascending" },
							{ value: "desc", label: "Descending" },
						]}
					/>
				</div>
			</div>

			<RecipeGrid
				recipes={filtered}
				isLoading={false}
				error={null}
				emptyTitle={
					recipes.length === 0 ? "No custom recipes yet" : "No matches"
				}
				emptyDescription={
					recipes.length === 0
						? "Create your first recipe to see it here"
						: "Try a different search term."
				}
			/>
		</div>
	);
}
