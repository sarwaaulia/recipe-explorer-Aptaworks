import { useEffect, useRef } from "react";
import { Button } from "./Button";

interface ConfirmDialogProps {
	open: boolean;
	title: string;
	description: string;
	confirmLabel?: string;
	isConfirming?: boolean;
	onConfirm: () => void;
	onCancel: () => void;
}

export function ConfirmDialog({
	open,
	title,
	description,
	confirmLabel = "Delete",
	isConfirming,
	onConfirm,
	onCancel,
}: ConfirmDialogProps) {
	const cancelRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		cancelRef.current?.focus();
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onCancel();
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [open, onCancel]);

	if (!open) return null;

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
			onClick={onCancel}
		>
			<div
				role="alertdialog"
				aria-modal="true"
				aria-labelledby="confirm-dialog-title"
				aria-describedby="confirm-dialog-description"
				className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
				onClick={(e) => e.stopPropagation()}
			>
				<h2
					id="confirm-dialog-title"
					className="font-display text-lg font-semibold"
				>
					{title}
				</h2>
				<p
					id="confirm-dialog-description"
					className="mt-2 text-sm text-black/60"
				>
					{description}
				</p>
				<div className="mt-6 flex justify-end gap-2">
					<Button
						ref={cancelRef}
						variant="secondary"
						onClick={onCancel}
						disabled={isConfirming}
					>
						Cancel
					</Button>
					<Button variant="danger" onClick={onConfirm} isLoading={isConfirming}>
						{confirmLabel}
					</Button>
				</div>
			</div>
		</div>
	);
}
