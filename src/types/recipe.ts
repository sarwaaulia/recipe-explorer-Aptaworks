export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Recipe {
	id: number | string;
	name: string;
	ingredients: string[];
	instructions: string[];
	prepTimeMinutes: number;
	cookTimeMinutes: number;
	servings: number;
	difficulty: Difficulty | string;
	cuisine: string;
	caloriesPerServing: number;
	tags: string[];
	userId?: number;
	image: string;
	rating: number;
	reviewCount?: number;
	mealType: string[];
	isCustom?: boolean;
	updatedAt?: number;
}

export type RecipeFormValues = Omit<
	Recipe,
	"id" | "isCustom" | "updatedAt" | "reviewCount"
>;

export interface RecipesApiResponse {
	recipes: Recipe[];
	total: number;
	skip: number;
	limit: number;
}

export interface TagsApiResponse extends Array<string> {}

export type SortField =
	| "name"
	| "rating"
	| "prepTimeMinutes"
	| "cookTimeMinutes";
export type SortDirection = "asc" | "desc";

export interface RecipeQuery {
	q: string;
	tag: string;
	mealType: string;
	sortBy: SortField;
	sortDir: SortDirection;
	page: number;
	limit: number;
}

export const DEFAULT_LIMIT = 12;
