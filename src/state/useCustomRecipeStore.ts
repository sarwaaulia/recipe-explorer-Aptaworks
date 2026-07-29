import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Recipe, RecipeFormValues } from "../types/recipe";

interface CustomRecipesState {
	recipes: Recipe[];
	getById: (id: string) => Recipe | undefined;
	addRecipe: (values: RecipeFormValues) => Recipe;
	updateRecipe: (id: string, values: RecipeFormValues) => void;
	deleteRecipe: (id: string) => void;
}

function makeId() {
	return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// store u/ create, read, update use zustand auto tersimpan di localstorage walau refresh
export const useCustomRecipesStore = create<CustomRecipesState>()(
	persist(
		(set, get) => ({
			recipes: [],

			getById: (id) => get().recipes.find((r) => String(r.id) === id),

			addRecipe: (values) => {
				const recipe: Recipe = {
					...values,
					id: makeId(),
					isCustom: true,
					updatedAt: Date.now(),
				};
				set((state) => ({ recipes: [recipe, ...state.recipes] }));
				return recipe;
			},

			updateRecipe: (id, values) =>
				set((state) => ({
					recipes: state.recipes.map((r) =>
						String(r.id) === id
							? { ...r, ...values, updatedAt: Date.now() }
							: r,
					),
				})),

			deleteRecipe: (id) =>
				set((state) => ({
					recipes: state.recipes.filter((r) => String(r.id) !== id),
				})),
		}),
		{ name: "recipe-explorer/custom-recipes" },
	),
);
