import { CatalogClient } from "@/components/catalog-client";
import { products } from "@/lib/data";

export default async function CatalogPage({
  searchParams
}: {
  searchParams: Promise<{ year?: string; brand?: string; q?: string; category?: string; department?: string }>;
}) {
  const params = await searchParams;
  const initialFilters = {
    year: params.year ?? "All",
    brand: params.brand ?? "All",
    category: params.category ?? "All",
    department: params.department ?? "All"
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.4em] text-muted">Catalog</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">A live archive index for collectible contemporary fashion.</h1>
        <p className="mt-5 text-sm leading-7 text-muted">
          Search in real time, filter by house, size, condition, year, and price, then move fluidly into object-level storytelling.
        </p>
      </div>
      <CatalogClient products={products} initialFilters={initialFilters} initialSearch={params.q ?? ""} />
    </div>
  );
}
