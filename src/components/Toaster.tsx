import { useToastStore } from "../state/useToastStore";
import { cn } from "../lib/utils";

export function Toaster() {
	const toasts = useToastStore((s) => s.toasts);
	const dismissToast = useToastStore((s) => s.dismissToast);

	return (
		<div
			className="fixed bottom-4 left-1/2 z-[60] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4"
			aria-live="polite"
			aria-atomic="true"
		>
			{toasts.map((toast) => (
				<div
					key={toast.id}
					role="status"
					className={cn(
						"flex items-start justify-between gap-3 rounded-lg px-4 py-3 text-sm shadow-lg",
						toast.variant === "success"
							? "bg-[var(--color-basil-dark)] text-white"
							: "bg-[var(--color-clay)] text-white",
					)}
				>
					<span>{toast.message}</span>
					<button
						onClick={() => dismissToast(toast.id)}
						aria-label="Dismiss notification"
						className="shrink-0 text-white/80 hover:text-white"
					>
						✕
					</button>
				</div>
			))}
		</div>
	);
}
