import { useEffect, useState } from "react";
import { fetchRecipeMealTypes, fetchRecipeTags } from "../api/recipeApi";

export function useFilterOptions() {
	const [tags, setTags] = useState<string[]>([]);
	const [mealTypes, setMealTypes] = useState<string[]>([]);

	useEffect(() => {
		const controller = new AbortController();
		fetchRecipeTags(controller.signal)
			.then(setTags)
			.catch(() => setTags([]));
		fetchRecipeMealTypes(controller.signal)
			.then(setMealTypes)
			.catch(() => setMealTypes([]));
		return () => controller.abort();
	}, []);

	return { tags, mealTypes };
}
