import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { RecipeForm } from "../widgets/RecipeForm";
import { useCustomRecipesStore } from "../state/useCustomRecipeStore";
import { useToastStore } from "../state/useToastStore";
import type { RecipeFormValues } from "../types/recipe";

export function CreateRecipeScene() {
	const navigate = useNavigate();
	const addRecipe = useCustomRecipesStore((s) => s.addRecipe);
	const showToast = useToastStore((s) => s.showToast);
	const [isSubmitting, setIsSubmitting] = useState(false);

	function handleSubmit(values: RecipeFormValues) {
		setIsSubmitting(true);
		const created = addRecipe(values);
		showToast(`Created "${created.name}"`);
		setIsSubmitting(false);
		navigate(`/recipes/${created.id}`);
	}

	return (
		<div className="mx-auto max-w-3xl">
			<Link
				to="/my-recipes"
				className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-basil-dark)] hover:underline"
			>
				← Back to my recipes
			</Link>
			<h1 className="font-display text-2xl font-semibold">New recipe</h1>
			<p className="mt-1 mb-6 text-sm text-black/60">
				Fill in the details below
			</p>
			<RecipeForm
				onSubmit={handleSubmit}
				onCancel={() => navigate("/my-recipes")}
				isSubmitting={isSubmitting}
				submitLabel="Create recipe"
			/>
		</div>
	);
}
