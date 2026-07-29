import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
	DEFAULT_LIMIT,
	type RecipeQuery,
	type SortDirection,
	type SortField,
} from "../types/recipe";

const VALID_SORT_FIELDS: SortField[] = [
	"name",
	"rating",
	"prepTimeMinutes",
	"cookTimeMinutes",
];

export function useRecipeQueryParams() {
	const [searchParams, setSearchParams] = useSearchParams();

	const query: RecipeQuery = useMemo(() => {
		const sortByRaw = searchParams.get("sortBy") ?? "";
		const sortBy = (VALID_SORT_FIELDS as string[]).includes(sortByRaw)
			? (sortByRaw as SortField)
			: "name";
		const sortDir: SortDirection =
			searchParams.get("sortDir") === "desc" ? "desc" : "asc";
		const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

		return {
			q: searchParams.get("q") ?? "",
			tag: searchParams.get("tag") ?? "all",
			mealType: searchParams.get("mealType") ?? "all",
			sortBy,
			sortDir,
			page,
			limit: DEFAULT_LIMIT,
		};
	}, [searchParams]);

	const setQuery = useCallback(
		(patch: Partial<RecipeQuery>) => {
			setSearchParams(
				(prev) => {
					const next = new URLSearchParams(prev);
					const resettingPage = !("page" in patch);

					for (const [key, value] of Object.entries(patch)) {
						if (value === undefined || value === "" || value === "all")
							next.delete(key);
						else next.set(key, String(value));
					}

					if (resettingPage) next.delete("page");
					return next;
				},
				{ replace: true },
			);
		},
		[setSearchParams],
	);

	return { query, setQuery };
}
