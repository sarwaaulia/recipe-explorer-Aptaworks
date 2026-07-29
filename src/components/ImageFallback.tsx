import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "../lib/utils";

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
	alt: string;
}

export function ImageWithFallback({
	alt,
	className,
	onError,
	...rest
}: ImageWithFallbackProps) {
	const [failed, setFailed] = useState(false);

	if (failed) {
		return (
			<div
				className={cn(
					"flex items-center justify-center bg-[#eee7d8] text-[var(--color-basil-dark)]",
					className,
				)}
				role="img"
				aria-label={alt}
			>
				<svg
					width="40%"
					height="40%"
					viewBox="0 0 24 24"
					fill="none"
					aria-hidden="true"
				>
					<path
						d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
						stroke="currentColor"
						strokeWidth="1.5"
					/>
					<circle
						cx="8.5"
						cy="9.5"
						r="1.5"
						stroke="currentColor"
						strokeWidth="1.5"
					/>
					<path
						d="M3 16l5-5 4 4 3-3 6 6"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinejoin="round"
					/>
				</svg>
			</div>
		);
	}

	return (
		<img
			alt={alt}
			className={className}
			onError={(e) => {
				setFailed(true);
				onError?.(e);
			}}
			loading="lazy"
			{...rest}
		/>
	);
}
