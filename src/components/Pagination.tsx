import { Button } from "./Button";

interface PaginationProps {
	page: number;
	limit: number;
	total: number;
	onPageChange: (page: number) => void;
}

export function Pagination({
	page,
	limit,
	total,
	onPageChange,
}: PaginationProps) {
	const totalPages = Math.max(1, Math.ceil(total / limit));
	if (totalPages <= 1) return null;

	const pageNumbers = getVisiblePages(page, totalPages);

	return (
		<nav
			aria-label="Pagination"
			className="mt-8 flex flex-wrap items-center justify-center gap-1"
		>
			<Button
				variant="secondary"
				onClick={() => onPageChange(page - 1)}
				disabled={page <= 1}
				aria-label="Previous page"
			>
				‹ Prev
			</Button>

			{pageNumbers.map((p, i) =>
				p === "ellipsis" ? (
					<span key={`e-${i}`} className="px-2 text-sm text-black/40">
						…
					</span>
				) : (
					<button
						key={p}
						onClick={() => onPageChange(p)}
						aria-current={p === page ? "page" : undefined}
						className={`min-w-[2.25rem] rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
							p === page
								? "bg-[var(--color-basil)] text-white"
								: "text-[var(--color-ink)] hover:bg-black/5"
						}`}
					>
						{p}
					</button>
				),
			)}

			<Button
				variant="secondary"
				onClick={() => onPageChange(page + 1)}
				disabled={page >= totalPages}
				aria-label="Next page"
			>
				Next ›
			</Button>
		</nav>
	);
}

function getVisiblePages(
	page: number,
	totalPages: number,
): (number | "ellipsis")[] {
	const pages = new Set<number>([1, totalPages, page, page - 1, page + 1]);
	const sorted = Array.from(pages)
		.filter((p) => p >= 1 && p <= totalPages)
		.sort((a, b) => a - b);

	const result: (number | "ellipsis")[] = [];
	let prev = 0;
	for (const p of sorted) {
		if (prev && p - prev > 1) result.push("ellipsis");
		result.push(p);
		prev = p;
	}
	return result;
}
