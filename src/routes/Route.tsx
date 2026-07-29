import { Route, Routes } from "react-router-dom";
import { RecipeListScene } from "../scenes/RecipeLists";
import { RecipeDetailScene } from "../scenes/RecipeDetail";
import { FavoritesScene } from "../scenes/Favourite";
import { MyRecipesScene } from "../scenes/MyRecipe";
import { CreateRecipeScene } from "../scenes/CreateRecipe";
import { EditRecipeScene } from "../scenes/EditRecipe";

export default function PageRoute() {
	return (
		<Routes>
			<Route path="/" element={<RecipeListScene />} />
			<Route path="/recipes/:id" element={<RecipeDetailScene />} />
			<Route path="/favorites" element={<FavoritesScene />} />
			<Route path="/my-recipes" element={<MyRecipesScene />} />
			<Route path="/my-recipes/new" element={<CreateRecipeScene />} />
			<Route path="/my-recipes/:id/edit" element={<EditRecipeScene />} />
			<Route
				path="*"
				element={
					<div className="py-20 text-center">
						<h1 className="font-display text-2xl font-semibold">
							Page not found
						</h1>
						<p className="mt-2 text-sm text-black/60">
							That page doesn't exist.
						</p>
					</div>
				}
			/>
		</Routes>
	);
}
