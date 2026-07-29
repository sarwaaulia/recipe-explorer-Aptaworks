import { useEffect, useRef, useState } from "react";
import { fetchRecipes } from "../api/recipeApi";
import { ApiError } from "../api/client";
import type { Recipe, RecipeQuery } from "../types/recipe";
import { useDebouncedValue } from "./useDebounceValue";

interface RecipesQueryResult {
	recipes: Recipe[];
	total: number;
	isLoading: boolean;
	error: string | null;
	reload: () => void;
}

const SORT_FIELD_TO_API: Record<string, string> = {
	name: "name",
	rating: "rating",
	prepTimeMinutes: "prepTimeMinutes",
	cookTimeMinutes: "cookTimeMinutes",
};

export function useRecipesQuery(query: RecipeQuery): RecipesQueryResult {
	const debouncedQ = useDebouncedValue(query.q, 400);
	const [recipes, setRecipes] = useState<Recipe[]>([]);
	const [total, setTotal] = useState(0);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [reloadToken, setReloadToken] = useState(0);
	const requestIdRef = useRef(0);

	useEffect(() => {
		const controller = new AbortController();
		const requestId = ++requestIdRef.current;
		setIsLoading(true);
		setError(null);

		fetchRecipes(
			{
				limit: query.limit,
				skip: (query.page - 1) * query.limit,
				q: debouncedQ,
				tag: query.tag,
				mealType: query.mealType,
				sortBy: SORT_FIELD_TO_API[query.sortBy],
				order: query.sortDir,
			},
			controller.signal,
		)
			.then((res) => {
				if (requestId !== requestIdRef.current) return;
				setRecipes(res.recipes);
				setTotal(res.total);
			})
			.catch((err) => {
				if (err instanceof DOMException && err.name === "AbortError") return;
				if (requestId !== requestIdRef.current) return;
				setError(
					err instanceof ApiError
						? err.message
						: "Something went wrong loading recipes.",
				);
				setRecipes([]);
				setTotal(0);
			})
			.finally(() => {
				if (requestId === requestIdRef.current) setIsLoading(false);
			});

		return () => controller.abort();
	}, [
		debouncedQ,
		query.tag,
		query.mealType,
		query.sortBy,
		query.sortDir,
		query.page,
		query.limit,
		reloadToken,
	]);

	return {
		recipes,
		total,
		isLoading,
		error,
		reload: () => setReloadToken((t) => t + 1),
	};
}
