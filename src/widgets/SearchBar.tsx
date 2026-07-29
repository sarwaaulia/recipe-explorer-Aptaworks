import { useEffect, useState } from "react";

interface SearchBarProps {
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
}

export function SearchBar({
	value,
	onChange,
	placeholder = "Search recipes…",
}: SearchBarProps) {
	const [local, setLocal] = useState(value);

	useEffect(() => setLocal(value), [value]);

	return (
		<div className="relative flex-1">
			<label htmlFor="recipe-search" className="sr-only">
				Search recipes
			</label>
			<svg
				aria-hidden="true"
				className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/40"
				viewBox="0 0 24 24"
				fill="none"
			>
				<circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
				<path
					d="M20 20l-3.5-3.5"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
			</svg>
			<input
				id="recipe-search"
				type="search"
				value={local}
				placeholder={placeholder}
				onChange={(e) => {
					setLocal(e.target.value);
					onChange(e.target.value);
				}}
				className="w-full rounded-lg border border-[var(--color-line)] bg-white py-2 pl-9 pr-3 text-sm focus:outline-none"
			/>
		</div>
	);
}
