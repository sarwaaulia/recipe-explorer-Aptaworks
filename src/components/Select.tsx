import { type SelectHTMLAttributes, useId } from "react";
import { cn } from "../lib/utils";

interface SelectOption {
	value: string;
	label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
	label: string;
	options: SelectOption[];
	hideLabel?: boolean;
}

export function Select({
	label,
	options,
	hideLabel,
	id,
	className,
	...rest
}: SelectProps) {
	const autoId = useId();
	const selectId = id ?? autoId;

	return (
		<div className="flex flex-col gap-1">
			<label
				htmlFor={selectId}
				className={cn(
					"text-sm font-medium text-[var(--color-ink)]",
					hideLabel ? "sr-only" : undefined,
				)}
			>
				{label}
			</label>
			<select
				id={selectId}
				className={cn(
					"rounded-lg border border-[var(--color-line)] bg-white px-3 py-2 text-sm text-[var(--color-ink)]",
					"focus:outline-none",
					className,
				)}
				{...rest}
			>
				{options.map((opt) => (
					<option key={opt.value} value={opt.value}>
						{opt.label}
					</option>
				))}
			</select>
		</div>
	);
}
