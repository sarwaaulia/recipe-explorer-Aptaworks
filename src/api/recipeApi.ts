import { apiGet } from "./client";
import type { Recipe, RecipesApiResponse } from "../types/recipe";

export interface FetchRecipesParams {
	limit: number;
	skip: number;
	q?: string;
	tag?: string;
	mealType?: string;
	sortBy?: string;
	order?: "asc" | "desc";
}

export async function fetchRecipes(
	params: FetchRecipesParams,
	signal?: AbortSignal,
): Promise<RecipesApiResponse> {
	const { limit, skip, q, tag, mealType, sortBy, order } = params;

	const search = new URLSearchParams();
	search.set("limit", String(limit));
	search.set("skip", String(skip));
	if (sortBy) {
		search.set("sortBy", sortBy);
		search.set("order", order ?? "asc");
	}

	let path = "/recipes";
	if (q && q.trim()) {
		path = "/recipes/search";
		search.set("q", q.trim());
	} else if (tag && tag !== "all") {
		path = `/recipes/tag/${encodeURIComponent(tag)}`;
	} else if (mealType && mealType !== "all") {
		path = `/recipes/meal-type/${encodeURIComponent(mealType)}`;
	}

	return apiGet<RecipesApiResponse>(`${path}?${search.toString()}`, signal);
}

export async function fetchRecipeById(
	id: number,
	signal?: AbortSignal,
): Promise<Recipe> {
	return apiGet<Recipe>(`/recipes/${id}`, signal);
}

export async function fetchRecipeTags(signal?: AbortSignal): Promise<string[]> {
	return apiGet<string[]>("/recipes/tags", signal);
}

export async function fetchRecipeMealTypes(
	signal?: AbortSignal,
): Promise<string[]> {
	return apiGet<string[]>("/recipes/meal-type", signal);
}
