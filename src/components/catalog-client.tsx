"use client";

import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { Product } from "@/lib/types";

type Filters = {
  brand: string;
  category: string;
  department: string;
  size: string;
  condition: string;
  year: string;
};

type CatalogClientProps = {
  products: Product[];
  initialFilters?: Partial<Filters>;
  initialSearch?: string;
};

type CheckboxEntry = {
  label: string;
  token: string;
  count: number;
};

type CriteriaChip =
  | { kind: "search"; key: string; label: string }
  | { kind: "brand"; key: string; label: string; value: string }
  | { kind: "condition"; key: string; label: string; value: string }
  | { kind: "year"; key: string; label: string; value: string }
  | { kind: "size"; key: string; label: string; value: string }
  | { kind: "price"; key: string; label: string };

const searchAliases: Record<string, string[]> = {
  mm6: ["maison margiela", "margiela"],
  ysl: ["saint laurent", "yves saint laurent"],
  "yves saint laurent": ["saint laurent", "ysl"]
};

const MAX_PRICE = 5000;
const MIN_PRICE = 0;

const sizeSections = [
  { label: "Menswear", groups: ["Tops", "Outerwear", "Footwear", "Accessories"] },
  { label: "Womenswear", groups: ["Footwear", "Accessories"] }
] as const;

const sizeRank: Record<string, number> = {
  XXS: 0,
  XS: 1,
  S: 2,
  M: 3,
  L: 4,
  XL: 5,
  XXL: 6,
  OS: 7
};

const euToUkMap: Record<string, string> = {
  "39": "6",
  "40": "6.5",
  "41": "7",
  "42": "8",
  "43": "9"
};

function createSizeGroupDefaults() {
  return {
    "Menswear:Tops": false,
    "Menswear:Outerwear": false,
    "Menswear:Footwear": false,
    "Menswear:Accessories": false,
    "Womenswear:Footwear": false,
    "Womenswear:Accessories": false
  } as Record<string, boolean>;
}

function createFootwearPathDefaults() {
  return {
    "Menswear:Footwear:EU": false,
    "Menswear:Footwear:UK": false,
    "Womenswear:Footwear:EU": false,
    "Womenswear:Footwear:UK": false
  } as Record<string, boolean>;
}

export function CatalogClient({ products, initialFilters, initialSearch = "" }: CatalogClientProps) {
  const { savedSearches, toggleSavedSearch } = useStore();
  const [search, setSearch] = useState(initialSearch);
  const deferredSearch = useDeferredValue(search);

  const [selectedBrands, setSelectedBrands] = useState<string[]>(() =>
    initialFilters?.brand && initialFilters.brand !== "All" ? [initialFilters.brand] : []
  );
  const [selectedConditions, setSelectedConditions] = useState<string[]>(() =>
    initialFilters?.condition && initialFilters.condition !== "All" ? [initialFilters.condition] : []
  );
  const [selectedYears, setSelectedYears] = useState<string[]>(() =>
    initialFilters?.year && initialFilters.year !== "All" ? [initialFilters.year] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>(() =>
    initialFilters?.size && initialFilters.size !== "All" ? [`raw:${initialFilters.size}`] : []
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [openSections, setOpenSections] = useState({
    brand: false,
    size: false,
    condition: false,
    year: false,
    price: false
  });
  const [openSizeGroups, setOpenSizeGroups] = useState<Record<string, boolean>>(createSizeGroupDefaults);
  const [openFootwearPaths, setOpenFootwearPaths] = useState<Record<string, boolean>>(createFootwearPathDefaults);

  const lockedCategory = initialFilters?.category && initialFilters.category !== "All" ? initialFilters.category : null;
  const lockedDepartment =
    initialFilters?.department && initialFilters.department !== "All" ? initialFilters.department : null;

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    setSelectedBrands(initialFilters?.brand && initialFilters.brand !== "All" ? [initialFilters.brand] : []);
    setSelectedConditions(initialFilters?.condition && initialFilters.condition !== "All" ? [initialFilters.condition] : []);
    setSelectedYears(initialFilters?.year && initialFilters.year !== "All" ? [initialFilters.year] : []);
    setSelectedSizes(initialFilters?.size && initialFilters.size !== "All" ? [`raw:${initialFilters.size}`] : []);
  }, [initialFilters]);

  const brandOptions = useMemo(
    () => Array.from(new Set(products.map((product) => product.brand))).sort((left, right) => left.localeCompare(right)),
    [products]
  );

  const conditionOptions = useMemo(
    () =>
      Array.from(new Set(products.map((product) => product.condition))).sort((left, right) => left.localeCompare(right)),
    [products]
  );

  const yearOptions = useMemo(
    () =>
      Array.from(new Set(products.map((product) => String(product.year)))).sort(
        (left, right) => Number(right) - Number(left)
      ),
    [products]
  );

  const numericMinPrice = clampNumber(minPrice, MIN_PRICE, MAX_PRICE, MIN_PRICE);
  const numericMaxPrice = clampNumber(maxPrice, MIN_PRICE, MAX_PRICE, MAX_PRICE);
  const effectiveMinPrice = Math.min(numericMinPrice, numericMaxPrice);
  const effectiveMaxPrice = Math.max(numericMinPrice, numericMaxPrice);

  const matchesProduct = useCallback(
    (
      product: Product,
      overrides?: Partial<{
        brands: string[];
        conditions: string[];
        years: string[];
        sizes: string[];
        min: number;
        max: number;
      }>
    ) => {
      const query = deferredSearch.trim().toLowerCase();
      const aliasTerms = query ? [query, ...(searchAliases[query] ?? [])] : [];
      const brands = overrides?.brands ?? selectedBrands;
      const conditions = overrides?.conditions ?? selectedConditions;
      const years = overrides?.years ?? selectedYears;
      const sizes = overrides?.sizes ?? selectedSizes;
      const min = overrides?.min ?? effectiveMinPrice;
      const max = overrides?.max ?? effectiveMaxPrice;

      if (lockedCategory && product.category !== lockedCategory) return false;
      if (lockedDepartment && product.department !== lockedDepartment) return false;
      if (brands.length > 0 && !brands.includes(product.brand)) return false;
      if (conditions.length > 0 && !conditions.includes(product.condition)) return false;
      if (years.length > 0 && !years.includes(String(product.year))) return false;
      if (sizes.length > 0 && !sizes.some((token) => productMatchesSizeToken(product, token))) return false;
      if (product.price < min || product.price > max) return false;

      if (!query) return true;

      return [
        product.name,
        product.brand,
        product.collection,
        product.season,
        product.description,
        product.archiveInfo,
        product.category,
        product.department
      ].some((value) => {
        const normalizedValue = value.toLowerCase();
        return aliasTerms.some((term) => normalizedValue.includes(term));
      });
    },
    [
      deferredSearch,
      effectiveMaxPrice,
      effectiveMinPrice,
      lockedCategory,
      lockedDepartment,
      selectedBrands,
      selectedConditions,
      selectedSizes,
      selectedYears
    ]
  );

  const filtered = useMemo(() => products.filter((product) => matchesProduct(product)), [matchesProduct, products]);

  const countBrand = useCallback(
    (brand: string) => products.filter((product) => matchesProduct(product, { brands: [brand] })).length,
    [matchesProduct, products]
  );

  const countCondition = useCallback(
    (condition: string) =>
      products.filter((product) => matchesProduct(product, { conditions: [condition] })).length,
    [matchesProduct, products]
  );

  const countYear = useCallback(
    (year: string) => products.filter((product) => matchesProduct(product, { years: [year] })).length,
    [matchesProduct, products]
  );

  const countSize = useCallback(
    (token: string) => products.filter((product) => matchesProduct(product, { sizes: [token] })).length,
    [matchesProduct, products]
  );

  const sizeEntries = useMemo(() => {
    const tree: Record<string, Record<string, { base: CheckboxEntry[]; EU: CheckboxEntry[]; UK: CheckboxEntry[] }>> = {
      Menswear: {
        Tops: { base: [], EU: [], UK: [] },
        Outerwear: { base: [], EU: [], UK: [] },
        Footwear: { base: [], EU: [], UK: [] },
        Accessories: { base: [], EU: [], UK: [] }
      },
      Womenswear: {
        Footwear: { base: [], EU: [], UK: [] },
        Accessories: { base: [], EU: [], UK: [] }
      }
    };

    for (const section of sizeSections) {
      for (const group of section.groups) {
        if (group === "Footwear") {
          const euTokens = new Set<string>();
          const ukTokens = new Set<string>();

          products
            .filter((product) => getSizeSection(product) === section.label && getSizeGroup(product) === group)
            .forEach((product) => {
              if (/^\d/.test(product.size)) {
                euTokens.add(`eu:${product.size}`);
                const ukValue = euToUkMap[product.size];
                if (ukValue) {
                  ukTokens.add(`uk:${ukValue}`);
                }
              }
            });

          tree[section.label][group].EU = Array.from(euTokens)
            .map((token) => ({
              token,
              label: token.replace("eu:", ""),
              count: countSize(token)
            }))
            .sort((left, right) => Number(left.label) - Number(right.label));

          tree[section.label][group].UK = Array.from(ukTokens)
            .map((token) => ({
              token,
              label: token.replace("uk:", ""),
              count: countSize(token)
            }))
            .sort((left, right) => Number(left.label) - Number(right.label));
        } else {
          const tokens = new Set<string>();

          products
            .filter((product) => getSizeSection(product) === section.label && getSizeGroup(product) === group)
            .forEach((product) => tokens.add(`raw:${product.size}`));

          if (group === "Accessories") {
            tokens.add("raw:OS/One Size");
          }

          tree[section.label][group].base = Array.from(tokens)
            .map((token) => ({
              token,
              label: token.replace("raw:", ""),
              count: countSize(token)
            }))
            .sort(sortSizeEntries);
        }
      }
    }

    return tree;
  }, [countSize, products]);

  const criteriaChips = useMemo<CriteriaChip[]>(() => {
    const chips: CriteriaChip[] = [];

    if (deferredSearch.trim()) {
      chips.push({
        kind: "search",
        key: "search",
        label: `"${deferredSearch.trim()}"`
      });
    }

    selectedBrands.forEach((brand) => {
      chips.push({
        kind: "brand",
        key: `brand-${brand}`,
        value: brand,
        label: brand.toUpperCase()
      });
    });

    selectedConditions.forEach((condition) => {
      chips.push({
        kind: "condition",
        key: `condition-${condition}`,
        value: condition,
        label: condition.toUpperCase()
      });
    });

    selectedYears.forEach((year) => {
      chips.push({
        kind: "year",
        key: `year-${year}`,
        value: year,
        label: year
      });
    });

    selectedSizes.forEach((token) => {
      chips.push({
        kind: "size",
        key: `size-${token}`,
        value: token,
        label: normalizeChipSizeLabel(token)
      });
    });

    if (minPrice.trim() || maxPrice.trim()) {
      const minLabel = minPrice.trim() ? `$${effectiveMinPrice}` : "";
      const maxLabel = maxPrice.trim() ? `$${effectiveMaxPrice}` : "";

      let label = "";
      if (minLabel && maxLabel) {
        label = `${minLabel} - ${maxLabel}`;
      } else if (minLabel) {
        label = `FROM ${minLabel}`;
      } else if (maxLabel) {
        label = `UP TO ${maxLabel}`;
      }

      chips.push({
        kind: "price",
        key: "price",
        label
      });
    }

    return chips;
  }, [
    deferredSearch,
    effectiveMaxPrice,
    effectiveMinPrice,
    maxPrice,
    minPrice,
    selectedBrands,
    selectedConditions,
    selectedSizes,
    selectedYears
  ]);

  const savedCriteriaValue = criteriaChips.map((chip) => chip.label).join(" | ");
  const hasCriteria = criteriaChips.length > 0;
  const searchAlreadySaved = hasCriteria && savedSearches.includes(savedCriteriaValue);

  const clearAllCriteria = () => {
    setSearch("");
    setSelectedBrands([]);
    setSelectedConditions([]);
    setSelectedYears([]);
    setSelectedSizes([]);
    setMinPrice("");
    setMaxPrice("");
  };

  const removeChip = (chip: CriteriaChip) => {
    if (chip.kind === "search") {
      setSearch("");
      return;
    }

    if (chip.kind === "brand") {
      setSelectedBrands((current) => current.filter((item) => item !== chip.value));
      return;
    }

    if (chip.kind === "condition") {
      setSelectedConditions((current) => current.filter((item) => item !== chip.value));
      return;
    }

    if (chip.kind === "year") {
      setSelectedYears((current) => current.filter((item) => item !== chip.value));
      return;
    }

    if (chip.kind === "size") {
      setSelectedSizes((current) => current.filter((item) => item !== chip.value));
      return;
    }

    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="space-y-4 lg:sticky lg:top-[8.4rem] lg:h-fit">
        <FilterSection
          title="Brand"
          isOpen={openSections.brand}
          onToggle={() => setOpenSections((current) => ({ ...current, brand: !current.brand }))}
        >
          <div className="space-y-3">
            {brandOptions.map((brand) => (
              <CheckboxRow
                key={brand}
                label={brand}
                count={countBrand(brand)}
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleSelection(brand, setSelectedBrands)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Size"
          isOpen={openSections.size}
          onToggle={() => setOpenSections((current) => ({ ...current, size: !current.size }))}
        >
          <div className="space-y-6">
            {sizeSections.map((section) => (
              <div key={section.label} className="space-y-4">
                <p className="text-[15px] font-semibold text-black">{section.label}</p>
                <div className="space-y-3">
                  {section.groups.map((group) => {
                    const groupKey = `${section.label}:${group}`;
                    const groupOpen = openSizeGroups[groupKey] ?? true;
                    const groupData = sizeEntries[section.label][group];

                    return (
                      <div key={groupKey} className="space-y-3">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSizeGroups((current) => ({ ...current, [groupKey]: !groupOpen }))
                          }
                          className="flex w-full items-center justify-between text-left text-[15px] text-black"
                        >
                          <span>{group}</span>
                          <span
                            className={`transition-transform duration-200 ${
                              groupOpen ? "rotate-180" : "rotate-0"
                            }`}
                          >
                            <ChevronDownIcon className="h-4 w-4" />
                          </span>
                        </button>

                        {groupOpen ? (
                          group === "Footwear" ? (
                            <div className="space-y-3 pl-3">
                              {(["EU", "UK"] as const).map((path) => {
                                const pathKey = `${section.label}:${group}:${path}`;
                                const pathOpen = openFootwearPaths[pathKey] ?? (path === "EU");
                                const entries = groupData[path];

                                return (
                                  <div key={pathKey} className="space-y-3">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenFootwearPaths((current) => ({
                                          ...current,
                                          [pathKey]: !pathOpen
                                        }))
                                      }
                                      className="flex w-full items-center justify-between text-left text-[14px] font-medium text-black"
                                    >
                                      <span>{path}</span>
                                      <span
                                        className={`transition-transform duration-200 ${
                                          pathOpen ? "rotate-180" : "rotate-0"
                                        }`}
                                      >
                                        <ChevronDownIcon className="h-4 w-4" />
                                      </span>
                                    </button>
                                    {pathOpen ? (
                                      <div className="space-y-3 pl-1">
                                        {entries.length > 0 ? (
                                          entries.map((entry) => (
                                            <CheckboxRow
                                              key={entry.token}
                                              label={entry.label}
                                              count={entry.count}
                                              checked={selectedSizes.includes(entry.token)}
                                              onChange={() => toggleSelection(entry.token, setSelectedSizes)}
                                            />
                                          ))
                                        ) : (
                                          <p className="text-sm text-muted">No sizes</p>
                                        )}
                                      </div>
                                    ) : null}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="space-y-3 pl-3">
                              {groupData.base.length > 0 ? (
                                groupData.base.map((entry) => (
                                  <CheckboxRow
                                    key={entry.token}
                                    label={entry.label}
                                    count={entry.count}
                                    checked={selectedSizes.includes(entry.token)}
                                    onChange={() => toggleSelection(entry.token, setSelectedSizes)}
                                  />
                                ))
                              ) : (
                                <p className="text-sm text-muted">No sizes</p>
                              )}
                            </div>
                          )
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Condition"
          isOpen={openSections.condition}
          onToggle={() => setOpenSections((current) => ({ ...current, condition: !current.condition }))}
        >
          <div className="space-y-3">
            {conditionOptions.map((condition) => (
              <CheckboxRow
                key={condition}
                label={condition}
                count={countCondition(condition)}
                checked={selectedConditions.includes(condition)}
                onChange={() => toggleSelection(condition, setSelectedConditions)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Year"
          isOpen={openSections.year}
          onToggle={() => setOpenSections((current) => ({ ...current, year: !current.year }))}
        >
          <div className="space-y-3">
            {yearOptions.map((year) => (
              <CheckboxRow
                key={year}
                label={year}
                count={countYear(year)}
                checked={selectedYears.includes(year)}
                onChange={() => toggleSelection(year, setSelectedYears)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Price"
          isOpen={openSections.price}
          onToggle={() => setOpenSections((current) => ({ ...current, price: !current.price }))}
        >
          <div className="grid grid-cols-2 gap-3">
            <PriceInput label="Min" value={minPrice} onChange={setMinPrice} />
            <PriceInput label="Max" value={maxPrice} onChange={setMaxPrice} />
          </div>
        </FilterSection>
      </aside>

      <div className="space-y-8">
        <div className="flex flex-col gap-4 border-b border-[var(--foreground)]/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-h-[72px] flex-1">
            <p className="mb-2 text-[11px] uppercase tracking-[0.28em] text-muted">Search criteria</p>
            {hasCriteria ? (
              <div className="flex flex-wrap items-center gap-2">
                {criteriaChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => removeChip(chip)}
                    className="inline-flex items-center gap-3 border border-black bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-black"
                  >
                    <span>{chip.label}</span>
                    <span className="text-[18px] leading-none">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllCriteria}
                  className="px-2 py-2 text-[14px] text-black underline-offset-2 hover:underline"
                >
                  Clear All
                </button>
              </div>
            ) : (
              <div className="min-h-[40px]" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (!hasCriteria) return;
                toggleSavedSearch(savedCriteriaValue);
              }}
              disabled={!hasCriteria}
              className={`inline-flex h-[44px] items-center justify-center border px-5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
                searchAlreadySaved
                  ? "border-black bg-black text-white"
                  : "border-[var(--foreground)]/12 bg-white text-black"
              } ${!hasCriteria ? "cursor-not-allowed opacity-35" : ""}`}
            >
              {searchAlreadySaved ? "Saved" : "Save Search"}
            </button>
            <div className="text-sm text-muted">{filtered.length} objects available</div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 4} />
            ))}
          </div>
        ) : (
          <div className="py-10">
            <h2 className="font-display text-4xl text-black">Nothing matched your search</h2>
            <p className="mt-4 text-sm uppercase tracking-[0.24em] text-muted">0 objects available</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterSection({
  title,
  isOpen,
  onToggle,
  children
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[var(--foreground)]/12 pb-4">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between pb-4 text-left"
      >
        <span className="text-[18px] font-semibold text-black">{title}</span>
        <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}>
          <ChevronDownIcon className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div>{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function CheckboxRow({
  label,
  count,
  checked,
  onChange
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 text-[15px]">
      <span className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <span
          className={`flex h-4 w-4 items-center justify-center border transition ${
            checked ? "border-black bg-black" : "border-[var(--foreground)]/38 bg-white"
          }`}
        >
          <span className={`h-1.5 w-1.5 bg-white transition ${checked ? "opacity-100" : "opacity-0"}`} />
        </span>
        <span className="text-black">{label}</span>
      </span>
      <span className="min-w-[1.75rem] rounded-sm bg-[#f3f3f3] px-1.5 py-0.5 text-center text-[11px] text-muted">
        {count}
      </span>
    </label>
  );
}

function PriceInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <div className="relative">
        <input
          type="number"
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={50}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder=""
          className="w-full min-w-0 border-2 border-black bg-white py-3 pl-7 pr-11 text-[13px] outline-none transition focus:border-black [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-black">$</span>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </span>
      </div>
    </label>
  );
}

function toggleSelection(value: string, setState: Dispatch<SetStateAction<string[]>>) {
  setState((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));
}

function clampNumber(value: string, min: number, max: number, fallback: number) {
  const parsed = Number(value);
  if (!value.trim() || Number.isNaN(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}

function normalizeChipSizeLabel(token: string) {
  if (token.startsWith("raw:")) {
    return token.replace("raw:", "").toUpperCase();
  }

  if (token.startsWith("eu:")) {
    return `EU ${token.replace("eu:", "")}`;
  }

  if (token.startsWith("uk:")) {
    return `UK ${token.replace("uk:", "")}`;
  }

  return token.toUpperCase();
}

function productMatchesSizeToken(product: Product, token: string) {
  if (token.startsWith("raw:")) {
    const normalizedToken = token.replace("raw:", "");
    if (normalizedToken === "OS/One Size") {
      return product.size === "OS" || product.size === "One Size" || product.size === "OS/One Size";
    }
    return product.size === normalizedToken;
  }

  if (token.startsWith("eu:")) {
    return isFootwear(product.category) && product.size === token.replace("eu:", "");
  }

  if (token.startsWith("uk:")) {
    return isFootwear(product.category) && euToUkMap[product.size] === token.replace("uk:", "");
  }

  return false;
}

function getSizeSection(product: Product) {
  return product.department === "womenswear" ? "Womenswear" : "Menswear";
}

function getSizeGroup(product: Product) {
  if (isFootwear(product.category)) return "Footwear";
  if (isOuterwear(product.category)) return "Outerwear";
  if (isAccessory(product.category)) return "Accessories";
  return "Tops";
}

function isFootwear(category: string) {
  return ["Sneakers", "Boots", "Heels", "Platforms", "Mules", "Flats", "Sandals", "Slip Ons"].includes(category);
}

function isOuterwear(category: string) {
  return [
    "Jackets",
    "Coats",
    "Bombers",
    "Blazers",
    "Parkas",
    "Raincoats",
    "Rain Jackets",
    "Heavy Coats",
    "Light Jackets",
    "Leather Jackets",
    "Down Jackets",
    "Vests"
  ].includes(category);
}

function isAccessory(category: string) {
  return [
    "Accessories",
    "Archive Objects",
    "Bags & Luggage",
    "Belts",
    "Glasses",
    "Gloves & Scarves",
    "Hats",
    "Jewelry & Watches",
    "Wallets",
    "Miscellaneous",
    "Sunglasses"
  ].includes(category);
}

function sortSizeEntries(left: CheckboxEntry, right: CheckboxEntry) {
  const leftLabel = left.label.toUpperCase();
  const rightLabel = right.label.toUpperCase();
  const leftRank = sizeRank[leftLabel];
  const rightRank = sizeRank[rightLabel];

  if (leftRank !== undefined && rightRank !== undefined) {
    return leftRank - rightRank;
  }

  if (leftRank !== undefined) return -1;
  if (rightRank !== undefined) return 1;

  const leftNumber = Number(left.label);
  const rightNumber = Number(right.label);

  if (!Number.isNaN(leftNumber) && !Number.isNaN(rightNumber)) {
    return leftNumber - rightNumber;
  }

  return left.label.localeCompare(right.label);
}
