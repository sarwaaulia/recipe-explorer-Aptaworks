import { Button } from "./Button";

interface ErrorStateProps {
	message: string;
	onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
	return (
		<div
			role="alert"
			className="flex flex-col items-center gap-3 rounded-xl border border-[var(--color-clay)]/30 bg-[var(--color-clay)]/5 px-6 py-14 text-center"
		>
			<svg
				width="40"
				height="40"
				viewBox="0 0 24 24"
				fill="none"
				aria-hidden="true"
				className="text-[var(--color-clay)]"
			>
				<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
				<path
					d="M12 8v5M12 16h.01"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
			</svg>
			<h3 className="font-display text-lg font-semibold text-[var(--color-clay)]">
				Couldn't load recipes
			</h3>
			<p className="max-w-sm text-sm text-black/60">{message}</p>
			{onRetry && (
				<Button variant="secondary" onClick={onRetry}>
					Try again
				</Button>
			)}
		</div>
	);
}
