import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface BadgeProps {
	children: ReactNode;
	tone?: "neutral" | "basil" | "saffron" | "clay";
	className?: string;
}

const TONE_CLASSES: Record<NonNullable<BadgeProps["tone"]>, string> = {
	neutral: "bg-black/5 text-[var(--color-ink)]",
	basil: "bg-[var(--color-basil)]/10 text-[var(--color-basil-dark)]",
	saffron: "bg-[var(--color-saffron)]/15 text-[#8a5f10]",
	clay: "bg-[var(--color-clay)]/10 text-[var(--color-clay)]",
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
				TONE_CLASSES[tone],
				className,
			)}
		>
			{children}
		</span>
	);
}
