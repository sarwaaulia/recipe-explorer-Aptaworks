import { type InputHTMLAttributes, useId } from "react";
import { cn } from "../lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label: string;
	error?: string;
	hint?: string;
}

export function Input({
	label,
	error,
	hint,
	id,
	className,
	...rest
}: InputProps) {
	const autoId = useId();
	const inputId = id ?? autoId;
	const hintId = hint ? `${inputId}-hint` : undefined;
	const errorId = error ? `${inputId}-error` : undefined;

	return (
		<div className="flex flex-col gap-1">
			<label
				htmlFor={inputId}
				className="text-sm font-medium text-[var(--color-ink)]"
			>
				{label}
			</label>
			<input
				id={inputId}
				aria-describedby={cn(hintId, errorId) || undefined}
				aria-invalid={Boolean(error) || undefined}
				className={cn(
					"rounded-lg border bg-white px-3 py-2 text-sm text-[var(--color-ink)] placeholder:text-black/40",
					"focus:outline-none",
					error ? "border-[var(--color-clay)]" : "border-[var(--color-line)]",
					className,
				)}
				{...rest}
			/>
			{hint && !error && (
				<span id={hintId} className="text-xs text-black/50">
					{hint}
				</span>
			)}
			{error && (
				<span
					id={errorId}
					role="alert"
					className="text-xs font-medium text-[var(--color-clay)]"
				>
					{error}
				</span>
			)}
		</div>
	);
}
