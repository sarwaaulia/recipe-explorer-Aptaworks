import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
	/** Recipe ids (API numbers or "custom-…" strings) the user has favorited. */
	favoriteIds: Set<string>;
	isFavorite: (id: number | string) => boolean;
	toggleFavorite: (id: number | string) => void;
	removeFavorite: (id: number | string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
	persist(
		(set, get) => ({
			favoriteIds: new Set(),

			isFavorite: (id) => get().favoriteIds.has(String(id)),

			toggleFavorite: (id) =>
				set((state) => {
					const next = new Set(state.favoriteIds);
					const key = String(id);
					if (next.has(key)) next.delete(key);
					else next.add(key);
					return { favoriteIds: next };
				}),

			removeFavorite: (id) =>
				set((state) => {
					const next = new Set(state.favoriteIds);
					next.delete(String(id));
					return { favoriteIds: next };
				}),
		}),
		{
			name: "recipe-explorer/favorites",
			partialize: (state) => ({ favoriteIds: Array.from(state.favoriteIds) }),
			merge: (persisted, current) => {
				const persistedIds =
					(persisted as { favoriteIds?: string[] } | undefined)?.favoriteIds ??
					[];
				return { ...current, favoriteIds: new Set(persistedIds) };
			},
		},
	),
);
