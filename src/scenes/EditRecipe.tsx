import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { RecipeForm } from "../widgets/RecipeForm";
import { useCustomRecipesStore } from "../state/useCustomRecipeStore";
import { useToastStore } from "../state/useToastStore";
import { EmptyState } from "../components/EmptyState";
import type { RecipeFormValues } from "../types/recipe";

export function EditRecipeScene() {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const recipe = useCustomRecipesStore((s) => (id ? s.getById(id) : undefined));
	const updateRecipe = useCustomRecipesStore((s) => s.updateRecipe);
	const showToast = useToastStore((s) => s.showToast);
	const [isSubmitting, setIsSubmitting] = useState(false);

	if (!id || !recipe) {
		return (
			<EmptyState
				title="Recipe not found"
				description="This recipe may have already been deleted."
			/>
		);
	}
	const recipeId = id;

	function handleSubmit(values: RecipeFormValues) {
		setIsSubmitting(true);
		updateRecipe(recipeId, values);
		showToast(`Saved changes to "${values.name}"`);
		setIsSubmitting(false);
		navigate(`/recipes/${recipeId}`);
	}

	return (
		<div className="mx-auto max-w-3xl">
			<Link
				to={`/recipes/${id}`}
				className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-basil-dark)] hover:underline"
			>
				← Back to recipe
			</Link>
			<h1 className="font-display text-2xl font-semibold">Edit recipe</h1>
			<p className="mt-1 mb-6 text-sm text-black/60">
				Changes are saved on this device.
			</p>
			<RecipeForm
				initialValues={recipe}
				onSubmit={handleSubmit}
				onCancel={() => navigate(`/recipes/${id}`)}
				isSubmitting={isSubmitting}
				submitLabel="Save changes"
			/>
		</div>
	);
}
