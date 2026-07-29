import { NavLink } from "react-router-dom";
import { Toaster } from "./components/Toaster";
import { cn } from "./lib/utils";
import PageRoute from "./routes/Route";

const NAV_LINKS = [
	{ to: "/", label: "Browse" },
	{ to: "/favorites", label: "Favorites" },
	{ to: "/my-recipes", label: "My recipes" },
];

function Header() {
	return (
		<header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-paper)]/95 backdrop-blur">
			<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
				<NavLink
					to="/"
					className="font-display text-base font-semibold text-[var(--color-basil-dark)] sm:text-lg"
				>
					<span className="hidden sm:inline">Recipe Explorer</span>
				</NavLink>
				<nav aria-label="Main" className="flex gap-1">
					{NAV_LINKS.map((link) => (
						<NavLink
							key={link.to}
							to={link.to}
							end={link.to === "/"}
							className={({ isActive }) =>
								cn(
									"rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
									isActive
										? "bg-[var(--color-basil)]/10 text-[var(--color-basil-dark)]"
										: "text-[var(--color-ink)]/70 hover:bg-black/5",
								)
							}
						>
							{link.label}
						</NavLink>
					))}
				</nav>
			</div>
		</header>
	);
}

export default function App() {
	return (
		<div className="min-h-screen">
			<Header />
			<main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
				<PageRoute />
			</main>
			<Toaster />
		</div>
	);
}
