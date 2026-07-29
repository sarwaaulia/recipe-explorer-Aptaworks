import { useEffect, useState } from "react";
import { MEAL_TYPES, fetchRecipeTags } from "../api/recipeApi";

export function useFilterOptions() {
	const [tags, setTags] = useState<string[]>([]);

	useEffect(() => {
		const controller = new AbortController();

		fetchRecipeTags(controller.signal)
			.then(setTags)
			.catch(() => setTags([]));

		return () => controller.abort();
	}, []);

	return { tags, mealTypes: MEAL_TYPES };
}
