export function cn(...inputs: (string | undefined | null | Record<string, boolean>)[]): string {
	return inputs
		.flat()
		.filter((x) => typeof x === "string")
		.join(" ");
}

export function formatMinutes(minutes: number): string {
	if (minutes < 60) return `${minutes} min`;
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;
	return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}

export function capitalize(value: string): string {
	return value.charAt(0).toUpperCase() + value.slice(1);
}

export function sortRecipes<
	T extends {
		name: string;
		rating: number;
		prepTimeMinutes: number;
		cookTimeMinutes: number;
	},
>(
	recipes: T[],
	sortBy: "name" | "rating" | "prepTimeMinutes" | "cookTimeMinutes",
	sortDir: "asc" | "desc",
): T[] {
	const sorted = [...recipes].sort((a, b) => {
		if (sortBy === "name") return a.name.localeCompare(b.name);
		return a[sortBy] - b[sortBy];
	});
	return sortDir === "desc" ? sorted.reverse() : sorted;
}
