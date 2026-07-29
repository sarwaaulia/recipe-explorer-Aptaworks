import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../lib/utils";

type Variant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: Variant;
	isLoading?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
	primary:
		"bg-[var(--color-basil)] text-white hover:bg-[var(--color-basil-dark)] disabled:bg-[var(--color-basil)]",
	secondary:
		"bg-white text-[var(--color-ink)] border border-[var(--color-line)] hover:bg-[#f3efe4]",
	danger: "bg-[var(--color-clay)] text-white hover:bg-[#a3431f]",
	ghost: "bg-transparent text-[var(--color-ink)] hover:bg-black/5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{ variant = "primary", isLoading, disabled, className, children, ...rest },
		ref,
	) => {
		return (
			<button
				ref={ref}
				disabled={disabled || isLoading}
				className={cn(
					"inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
					"disabled:cursor-not-allowed disabled:opacity-60",
					VARIANT_CLASSES[variant],
					className,
				)}
				aria-busy={isLoading || undefined}
				{...rest}
			>
				{isLoading && (
					<span
						className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
						aria-hidden="true"
					/>
				)}
				{children}
			</button>
		);
	},
);
Button.displayName = "Button";
