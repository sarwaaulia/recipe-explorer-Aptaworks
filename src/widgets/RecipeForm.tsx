import { useState } from "react";
import { Input } from "../components/Input";
import { Textarea } from "../components/TextArea";
import { Select } from "../components/Select";
import { Button } from "../components/Button";
import type { Difficulty, RecipeFormValues } from "../types/recipe";

interface RecipeFormProps {
	initialValues?: Partial<RecipeFormValues>;
	onSubmit: (values: RecipeFormValues) => void;
	onCancel: () => void;
	isSubmitting?: boolean;
	submitLabel?: string;
}

interface FormErrors {
	name?: string;
	cuisine?: string;
	ingredients?: string;
	instructions?: string;
	prepTimeMinutes?: string;
	cookTimeMinutes?: string;
	servings?: string;
	rating?: string;
}

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

const FALLBACK_IMAGE = "https://cdn.dummyjson.com/recipe-images/1.webp";

function linesToList(value: string): string[] {
	return value
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean);
}

export function RecipeForm({
	initialValues,
	onSubmit,
	onCancel,
	isSubmitting,
	submitLabel = "Save recipe",
}: RecipeFormProps) {
	const [name, setName] = useState(initialValues?.name ?? "");
	const [cuisine, setCuisine] = useState(initialValues?.cuisine ?? "");
	const [difficulty, setDifficulty] = useState<Difficulty>(
		(initialValues?.difficulty as Difficulty) ?? "Easy",
	);
	const [image, setImage] = useState(initialValues?.image ?? "");
	const [servings, setServings] = useState(
		String(initialValues?.servings ?? 2),
	);
	const [prepTimeMinutes, setPrepTimeMinutes] = useState(
		String(initialValues?.prepTimeMinutes ?? 10),
	);
	const [cookTimeMinutes, setCookTimeMinutes] = useState(
		String(initialValues?.cookTimeMinutes ?? 20),
	);
	const [caloriesPerServing, setCaloriesPerServing] = useState(
		String(initialValues?.caloriesPerServing ?? 300),
	);
	const [rating, setRating] = useState(String(initialValues?.rating ?? 4.5));
	const [tags, setTags] = useState((initialValues?.tags ?? []).join(", "));
	const [mealType, setMealType] = useState(
		(initialValues?.mealType ?? []).join(", "),
	);
	const [ingredients, setIngredients] = useState(
		(initialValues?.ingredients ?? []).join("\n"),
	);
	const [instructions, setInstructions] = useState(
		(initialValues?.instructions ?? []).join("\n"),
	);
	const [errors, setErrors] = useState<FormErrors>({});

	function validate(): FormErrors {
		const next: FormErrors = {};
		if (!name.trim()) next.name = "Give the recipe a name.";
		if (!cuisine.trim()) next.cuisine = "Add a cuisine, e.g. Italian.";
		if (linesToList(ingredients).length === 0)
			next.ingredients = "Add at least one ingredient.";
		if (linesToList(instructions).length === 0)
			next.instructions = "Add at least one instruction step.";

		const prep = Number(prepTimeMinutes);
		if (!Number.isFinite(prep) || prep < 0)
			next.prepTimeMinutes = "Enter a prep time of 0 or more minutes.";

		const cook = Number(cookTimeMinutes);
		if (!Number.isFinite(cook) || cook < 0)
			next.cookTimeMinutes = "Enter a cook time of 0 or more minutes.";

		const servingsNum = Number(servings);
		if (!Number.isFinite(servingsNum) || servingsNum < 1)
			next.servings = "Servings must be at least 1.";

		const ratingNum = Number(rating);
		if (!Number.isFinite(ratingNum) || ratingNum < 0 || ratingNum > 5)
			next.rating = "Rating must be between 0 and 5.";

		return next;
	}

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		const validationErrors = validate();
		setErrors(validationErrors);
		if (Object.keys(validationErrors).length > 0) return;

		onSubmit({
			name: name.trim(),
			cuisine: cuisine.trim(),
			difficulty,
			image: image.trim() || FALLBACK_IMAGE,
			servings: Number(servings),
			prepTimeMinutes: Number(prepTimeMinutes),
			cookTimeMinutes: Number(cookTimeMinutes),
			caloriesPerServing: Number(caloriesPerServing) || 0,
			rating: Number(rating),
			tags: tags
				.split(",")
				.map((t) => t.trim())
				.filter(Boolean),
			mealType: mealType
				.split(",")
				.map((t) => t.trim())
				.filter(Boolean),
			ingredients: linesToList(ingredients),
			instructions: linesToList(instructions),
		});
	}

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Input
					label="Recipe name"
					value={name}
					onChange={(e) => setName(e.target.value)}
					error={errors.name}
					required
				/>
				<Input
					label="Cuisine"
					value={cuisine}
					onChange={(e) => setCuisine(e.target.value)}
					error={errors.cuisine}
					required
				/>
			</div>

			<div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
				<Select
					label="Difficulty"
					value={difficulty}
					onChange={(e) => setDifficulty(e.target.value as Difficulty)}
					options={DIFFICULTIES.map((d) => ({ value: d, label: d }))}
				/>
				<Input
					label="Prep time (min)"
					type="number"
					min={0}
					value={prepTimeMinutes}
					onChange={(e) => setPrepTimeMinutes(e.target.value)}
					error={errors.prepTimeMinutes}
				/>
				<Input
					label="Cook time (min)"
					type="number"
					min={0}
					value={cookTimeMinutes}
					onChange={(e) => setCookTimeMinutes(e.target.value)}
					error={errors.cookTimeMinutes}
				/>
				<Input
					label="Servings"
					type="number"
					min={1}
					value={servings}
					onChange={(e) => setServings(e.target.value)}
					error={errors.servings}
				/>
			</div>

			<div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
				<Input
					label="Rating (0-5)"
					type="number"
					min={0}
					max={5}
					step={0.1}
					value={rating}
					onChange={(e) => setRating(e.target.value)}
					error={errors.rating}
				/>
				<Input
					label="Calories / serving"
					type="number"
					min={0}
					value={caloriesPerServing}
					onChange={(e) => setCaloriesPerServing(e.target.value)}
				/>
				<Input
					label="Image URL"
					value={image}
					onChange={(e) => setImage(e.target.value)}
					hint="Leave blank to use a placeholder image."
				/>
			</div>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Input
					label="Tags (comma-separated)"
					value={tags}
					onChange={(e) => setTags(e.target.value)}
					placeholder="Comfort food, Quick"
				/>
				<Input
					label="Meal type (comma-separated)"
					value={mealType}
					onChange={(e) => setMealType(e.target.value)}
					placeholder="Dinner, Lunch"
				/>
			</div>

			<Textarea
				label="Ingredients (one per line)"
				value={ingredients}
				onChange={(e) => setIngredients(e.target.value)}
				error={errors.ingredients}
				rows={5}
				placeholder={"2 cups flour\n1 tsp salt"}
			/>

			<Textarea
				label="Instructions (one step per line)"
				value={instructions}
				onChange={(e) => setInstructions(e.target.value)}
				error={errors.instructions}
				rows={6}
				placeholder={"Preheat oven to 180°C\nMix dry ingredients"}
			/>

			<div className="mt-2 flex justify-end gap-2">
				<Button
					type="button"
					variant="secondary"
					onClick={onCancel}
					disabled={isSubmitting}
				>
					Cancel
				</Button>
				<Button type="submit" isLoading={isSubmitting} variant="ghost" className="text-black">
					{submitLabel}
				</Button>
			</div>
		</form>
	);
}
