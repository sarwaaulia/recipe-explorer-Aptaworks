import { Select } from "../components/Select";
import { capitalize } from "../lib/utils";
import type { RecipeQuery, SortDirection, SortField } from "../types/recipe";

interface RecipeFiltersProps {
	query: RecipeQuery;
	tags: string[];
	mealTypes: string[];
	onChange: (patch: Partial<RecipeQuery>) => void;
}

const SORT_OPTIONS: { value: SortField; label: string }[] = [
	{ value: "name", label: "Name" },
	{ value: "rating", label: "Rating" },
	{ value: "prepTimeMinutes", label: "Prep time" },
	{ value: "cookTimeMinutes", label: "Cook time" },
];

export function RecipeFilters({
	query,
	tags,
	mealTypes,
	onChange,
}: RecipeFiltersProps) {
	return (
		<div className="flex flex-wrap gap-3">
			<Select
				label="Filter by tag"
				hideLabel
				value={query.tag}
				onChange={(e) => onChange({ tag: e.target.value, mealType: "all" })}
				options={[
					{ value: "all", label: "All tags" },
					...tags.map((t) => ({ value: t, label: capitalize(t) })),
				]}
				className="min-w-[9rem]"
			/>
			<Select
				label="Filter by meal type"
				hideLabel
				value={query.mealType}
				onChange={(e) => onChange({ mealType: e.target.value, tag: "all" })}
				options={[
					{ value: "all", label: "All meal types" },
					...mealTypes.map((m) => ({ value: m, label: capitalize(m) })),
				]}
				className="min-w-[9.5rem]"
			/>
			<div className="flex gap-2">
				<Select
					label="Sort by"
					hideLabel
					value={query.sortBy}
					onChange={(e) => onChange({ sortBy: e.target.value as SortField })}
					options={SORT_OPTIONS}
					className="min-w-[8rem]"
				/>
				<Select
					label="Sort direction"
					hideLabel
					value={query.sortDir}
					onChange={(e) =>
						onChange({ sortDir: e.target.value as SortDirection })
					}
					options={[
						{ value: "asc", label: "Ascending" },
						{ value: "desc", label: "Descending" },
					]}
					className="min-w-[7.5rem]"
				/>
			</div>
		</div>
	);
}
