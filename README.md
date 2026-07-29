# Recipe Explorer

A small app to search, filter, sort, favorite, and manage recipes, built for
a front-end take-home assignment. Recipe data comes from
[DummyJSON](https://dummyjson.com/docs/recipes); favorites and
user-created recipes live in a Zustand store and are persisted to
`localStorage`.

## Tech stack

- [Vite](https://vite.dev) + React + TypeScript
- [Zustand](https://zustand.docs.pmnd.rs/) for client state (with the `persist` middleware for localStorage)
- [React Router](https://reactrouter.com/) for routing (scenes + URL query params)
- [Tailwind CSS v4](https://tailwindcss.com/) for styling

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. It talks to the public DummyJSON
API directly from the browser, so no backend or `.env` setup is needed.

Other scripts:

```bash
npm run build    # type-check (tsc -b) and produce a production build in dist/
npm run preview  # preview the production build locally
npm run lint     # oxlint
```

## Folder structure

The app is organized "microfrontend style" — by what a piece of code _is_,
not by which page it happens to appear on — so any layer can be scanned on
its own:

```
recipe-explorer-Aptaworks/
├── src/
│   ├── api/                         Talks to DummyJSON.
│   │   ├── client.ts                Low-level fetch wrapper, err handler
│   │   └── recipeApi.ts/            Recipe endpoints
│   ├── state/                              Zustand stores
│   │   ├── useFavouriteRecipeStore.ts/     (persisted).
│   │   ├── useCustomRecipeStore.ts         CRUD (persisted)
│   │   └── useToastStore.ts                (not persisted).
│   ├── components/                    Small, reusable, presentational UI
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── TextArea.tsx
│   │   ├── Select.tsx
│   │   ├── Badge.tsx
│   │   ├── RatingStar.tsx
│   │   ├── ImageFallback.tsx
│   │   ├── Skeleton.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── DialogConfirmation.tsx
│   │   ├── Pagination.tsx
│   │   ├── Toaster.tsx
│   │   └── FavouriteButton.tsx.
│   ├── widgets/                             Medium/large UI
│   │   ├── RecipeCard.tsx
│   │   ├── RecipeGrid.tsx
│   │   ├── SearchBar.tsx
│   │   ├── RecipeFilters.tsx
│   │   ├── RecipeForm.tsx
│   │   └── RecipeDetail.tsx
│   ├── scenes/                              Full pages
│   │   ├── RecipeList.tsx                    "/"
│   │   ├── RecipeDetail.tsx                  "/recipes/:id"
│   │   ├── Favorite.tsx                      "/favorite"
│   │   ├── MyRecipe.tsx                      "/my-recipes"
│   │   ├── CreateRecipe.tsx                  "/my-recipes/new"
│   │   └── EditRecipe.tsx                    "/my-recipes/:id/edit"
│   ├── hooks/                    debounce, URL query-param sync, the recipes data fetch, filter option loading.
│   │   ├── useDebounceValue.ts
│   │   ├── useFilterOptions.ts
│   │   ├── useQueryParams.ts
│   │   └── useRecipesQuery.ts
│   ├── types/                               Shared TypeScript types
│   │   └── recipe.ts
│   ├── lib/                                 Small stateless helpers
│   │   └── utils.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── package-lock.json
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## State management approach

There are two clearly separate kinds of state in this app, handled two
different ways:

**1. Server data (API recipes, tags, meal types) — local component state via hooks, not Zustand.**
This data is a _read-through cache of a request_, not something the app
owns. `useRecipesQuery` fetches the current page of recipes whenever the
search/filter/sort/page inputs change, tracks `isLoading`/`error`, and
cancels in-flight requests with `AbortController` so a fast typist never
sees a stale response win a race. Putting this in Zustand would just mean
manually re-implementing what a fetch hook already gives us for free, so it
stays local.

**2. Client-owned data (favorites, custom recipes, toasts) — Zustand.**
This is data the _app_ is the source of truth for, so it lives in three
small, focused stores instead of one big one:

- `useFavoritesStore` — a `Set<string>` of favorited recipe ids (recipe ids
  are numbers from the API or `"custom-…"` strings for local recipes, so
  everything is normalized to a string). Wrapped in Zustand's `persist`
  middleware, which writes to `localStorage` under
  `recipe-explorer/favorites` on every change and rehydrates it on load.
  Since `persist` only serializes plain JSON, the store's `partialize`/`merge`
  options convert the `Set` to/from an array at the storage boundary.
- `useCustomRecipesStore` — the array of user-created recipes plus
  `addRecipe` / `updateRecipe` / `deleteRecipe` actions. This is the store
  the create/edit/delete requirement targets: every mutation goes through
  one of these three actions, and `persist` mirrors the whole array to
  `localStorage` under `recipe-explorer/custom-recipes` automatically —
  there's no separate "save to localStorage" step to remember to call.
- `useToastStore` — short-lived success/error messages shown after actions.
  Deliberately _not_ persisted; a toast has no meaning after a refresh.

Components read from these stores with selectors (e.g.
`useFavoritesStore((s) => s.isFavorite(id))`) so a component only
re-renders when the slice it actually reads changes — a card doesn't
re-render because an unrelated recipe was favorited.

**Why not one giant store?** Splitting by concern (favorites vs. custom
recipes vs. toasts) keeps each store's job obvious, keeps `persist` config
scoped to data that should actually survive a refresh, and avoids a single
store update in one feature causing unrelated re-renders elsewhere.

**URL as state for search/filter/sort/pagination.** Rather than duplicating
this in a store, `useRecipeQueryParams` reads and writes React Router's
`useSearchParams`. That means the URL is always the single source of truth
for "what am I looking at" — refresh, back/forward, and sharing a link all
just work, and search/filter/sort/pagination can never drift out of sync
with each other because they're all patched through the same `setQuery`
call.

## Notable UX/implementation details

- **Search** is debounced (400ms) before it triggers a network request, but
  the input itself updates instantly and the URL updates as you type, so
  the visible state (and the back button) is never behind your typing.
- **Filtering** uses DummyJSON's dedicated `/recipes/tag/:tag` and
  `/recipes/meal-type/:type` endpoints rather than filtering a fetched page
  client-side, so filtering and pagination stay consistent (the `total`
  count and page count are always for the filtered set). When search text
  is present it takes precedence (hits `/recipes/search`), then tag, then
  meal type — the app only ever asks the API for one dimension at a time,
  since that's what the API itself supports.
- **Sorting** is passed through as `sortBy`/`order` on the API request for
  the main browse view; "My Recipes" sorts client-side with the same
  comparator (`lib/utils.ts#sortRecipes`) since it's a small local list.
- **Pagination** uses `limit`/`skip` derived directly from the current page
  and page size.
- **Favorites** work identically for API recipes and custom recipes (both
  are just an id in the same `Set`), including on the Favorites page, where
  custom favorites are read straight from the custom-recipes store and API
  favorites are fetched by id.
- **Create/edit** share one `RecipeForm` widget. Validation is synchronous
  and field-level (required name/cuisine, at least one ingredient/step,
  numeric ranges for time/servings/rating); errors are shown inline next to
  the field, and the submit button shows a loading state while the store
  update happens.
- **Delete** always goes through a `ConfirmDialog` (focus-trapped, closes on
  Escape) before `useCustomRecipesStore.deleteRecipe` is called.
- **Feedback**: every create/update/delete/favorite action shows a toast
  (`useToastStore`) confirming what happened.
- **Images** use `ImageWithFallback`, which swaps in a simple inline SVG
  placeholder if the recipe image fails to load, instead of a broken-image icon.
- **Loading**: skeleton cards for the grid, a skeleton layout for the detail
  page, and a spinner + disabled state on in-flight buttons.
- **Accessibility**: every input has a real associated `<label>` (visually
  hidden where the design calls for it), the confirm dialog is a focus-trapped
  `alertdialog`, toasts are in an `aria-live` region, and focus rings are
  preserved (`:focus-visible`) rather than suppressed.

## Known simplifications

- Custom recipes and API recipes are kept as two separate lists in the UI
  (browse vs. "My Recipes") rather than merged into one paginated feed —
  DummyJSON's pagination/sorting only applies to its own data, so merging
  them would either break pagination math or require re-implementing
  pagination client-side. Favorites still work across both.
- Ingredients and instructions are edited as one-item-per-line text areas in
  the form rather than a dynamic add/remove-row list, to keep the form
  itself simple; they're still stored as proper `string[]`.
