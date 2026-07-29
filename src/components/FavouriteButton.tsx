import { useFavoritesStore } from "../state/useFavouriteRecipeStore";
import { useToastStore } from "../state/useToastStore";
import { cn } from "../lib/utils";

interface FavoriteButtonProps {
	id: number | string;
	name: string;
	className?: string;
}

export function FavoriteButton({ id, name, className }: FavoriteButtonProps) {
	const isFavorite = useFavoritesStore((s) => s.isFavorite(id));
	const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
	const showToast = useToastStore((s) => s.showToast);

	return (
		<button
			type="button"
			onClick={(e) => {
				e.stopPropagation();
				toggleFavorite(id);
				showToast(
					isFavorite
						? `Removed "${name}" from favorites`
						: `Added "${name}" to favorites`,
				);
			}}
			aria-pressed={isFavorite}
			aria-label={
				isFavorite
					? `Remove ${name} from favorites`
					: `Add ${name} to favorites`
			}
			className={cn(
				"flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg shadow transition-colors hover:bg-white",
				isFavorite ? "text-[var(--color-clay)]" : "text-black/40",
				className,
			)}
		>
			<span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
		</button>
	);
}
