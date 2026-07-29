import { type TextareaHTMLAttributes, useId } from "react";
import { cn } from "../lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
	label: string;
	error?: string;
	hint?: string;
}

export function Textarea({
	label,
	error,
	hint,
	id,
	className,
	...rest
}: TextareaProps) {
	const autoId = useId();
	const areaId = id ?? autoId;
	const hintId = hint ? `${areaId}-hint` : undefined;
	const errorId = error ? `${areaId}-error` : undefined;

	return (
		<div className="flex flex-col gap-1">
			<label
				htmlFor={areaId}
				className="text-sm font-medium text-[var(--color-ink)]"
			>
				{label}
			</label>
			<textarea
				id={areaId}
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
