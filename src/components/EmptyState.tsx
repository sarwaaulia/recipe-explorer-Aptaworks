import type { ReactNode } from "react";

interface EmptyStateProps {
	title: string;
	description?: string;
	action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
	return (
		<div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-[var(--color-line)] bg-white/60 px-6 py-14 text-center">
			<svg
				width="56"
				height="56"
				viewBox="0 0 24 24"
				fill="none"
				aria-hidden="true"
				className="text-[var(--color-basil)]/60"
			>
				<path
					d="M12 3c-1.5 2-4 3.5-4 6.5A4 4 0 0 0 12 13.5a4 4 0 0 0 4-4C16 6.5 13.5 5 12 3Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinejoin="round"
				/>
				<path
					d="M12 13.5V21M8 21h8"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
			</svg>
			<h3 className="font-display text-lg font-semibold">{title}</h3>
			{description && (
				<p className="max-w-sm text-sm text-black/60">{description}</p>
			)}
			{action}
		</div>
	);
}
