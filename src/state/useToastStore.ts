import { create } from "zustand";

export interface Toast {
	id: number;
	message: string;
	variant: "success" | "error";
}

interface ToastState {
	toasts: Toast[];
	showToast: (message: string, variant?: Toast["variant"]) => void;
	dismissToast: (id: number) => void;
}

export const useToastStore = create<ToastState>()((set) => ({
	toasts: [],
	showToast: (message, variant = "success") => {
		const id = Date.now() + Math.random();
		set((state) => ({ toasts: [...state.toasts, { id, message, variant }] }));
		setTimeout(() => {
			set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
		}, 3200);
	},
	dismissToast: (id) =>
		set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
