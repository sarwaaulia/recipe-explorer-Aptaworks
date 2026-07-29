import { cn } from "../lib/utils";

export function Skeleton({ className }: { className?: string }) {
	return (
		<div className={cn("skeleton rounded-lg", className)} aria-hidden="true" />
	);
}

export function RecipeCardSkeleton() {
	return (
		<div className="flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-white">
			<Skeleton className="h-40 w-full rounded-none" />
			<div className="flex flex-col gap-2 p-4">
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-3 w-1/2" />
				<div className="mt-2 flex gap-2">
					<Skeleton className="h-5 w-14" />
					<Skeleton className="h-5 w-14" />
				</div>
			</div>
		</div>
	);
}

export function RecipeGridSkeleton({ count = 8 }: { count?: number }) {
	return (
		<div
			className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
			aria-label="Loading recipes"
			role="status"
		>
			{Array.from({ length: count }).map((_, i) => (
				<RecipeCardSkeleton key={i} />
			))}
		</div>
	);
}
