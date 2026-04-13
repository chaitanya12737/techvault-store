import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { SAMPLE_CATEGORIES, useProducts } from "@/hooks/useProducts";
import type { SearchFilter, SortOrder } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ─── Constants ───────────────────────────────────────────────────────────────

const RATING_OPTIONS = [
  { value: 4, label: "4+ Stars" },
  { value: 3, label: "3+ Stars" },
  { value: 2, label: "2+ Stars" },
];

const DISPLAY_SORT = [
  { value: "Newest", label: "Newest" },
  { value: "PriceAsc", label: "Price: Low to High" },
  { value: "PriceDesc", label: "Price: High to Low" },
  { value: "RatingDesc", label: "Top Rated" },
];

const CATEGORIES = SAMPLE_CATEGORIES.filter((c) => c !== "All");
const MIN_PRICE = 0;
const MAX_PRICE = 2500;

// ─── Types ────────────────────────────────────────────────────────────────────

interface ActiveFilter {
  id: string;
  label: string;
  onRemove: () => void;
}

// ─── FilterPanel ──────────────────────────────────────────────────────────────

interface FilterPanelProps {
  selectedCategories: string[];
  onCategoryChange: (cat: string) => void;
  minPrice: string;
  maxPrice: string;
  onMinPrice: (v: string) => void;
  onMaxPrice: (v: string) => void;
  selectedRating: number | null;
  onRatingChange: (r: number | null) => void;
  onClearAll: () => void;
}

function FilterPanel({
  selectedCategories,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPrice,
  onMaxPrice,
  selectedRating,
  onRatingChange,
  onClearAll,
}: FilterPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <Label
              key={cat}
              className="flex items-center gap-2.5 cursor-pointer group"
              data-ocid={`filter-category-${cat.toLowerCase()}`}
            >
              <Checkbox
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() => onCategoryChange(cat)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors-fast">
                {cat}
              </span>
            </Label>
          ))}
        </div>
      </div>

      <Separator className="bg-border/60" />

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Price Range
        </h3>
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none">
              $
            </span>
            <Input
              type="number"
              placeholder={String(MIN_PRICE)}
              value={minPrice}
              onChange={(e) => onMinPrice(e.target.value)}
              min={MIN_PRICE}
              max={MAX_PRICE}
              className="pl-6 bg-secondary border-border text-sm h-9"
              data-ocid="filter-min-price"
              aria-label="Minimum price"
            />
          </div>
          <span className="text-muted-foreground text-xs shrink-0">to</span>
          <div className="relative flex-1">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none">
              $
            </span>
            <Input
              type="number"
              placeholder={String(MAX_PRICE)}
              value={maxPrice}
              onChange={(e) => onMaxPrice(e.target.value)}
              min={MIN_PRICE}
              max={MAX_PRICE}
              className="pl-6 bg-secondary border-border text-sm h-9"
              data-ocid="filter-max-price"
              aria-label="Maximum price"
            />
          </div>
        </div>
      </div>

      <Separator className="bg-border/60" />

      {/* Rating */}
      <div>
        <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Customer Rating
        </h3>
        <div className="flex flex-col gap-2">
          {RATING_OPTIONS.map(({ value, label }) => (
            <Label
              key={value}
              className="flex items-center gap-2.5 cursor-pointer group"
              data-ocid={`filter-rating-${value}`}
            >
              <Checkbox
                checked={selectedRating === value}
                onCheckedChange={() =>
                  onRatingChange(selectedRating === value ? null : value)
                }
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors-fast flex items-center gap-1">
                {label}
              </span>
            </Label>
          ))}
        </div>
      </div>

      <Separator className="bg-border/60" />

      <Button
        variant="outline"
        size="sm"
        onClick={onClearAll}
        data-ocid="filter-clear-all"
        className="w-full border-border/60 text-muted-foreground hover:text-foreground"
      >
        Clear All Filters
      </Button>
    </div>
  );
}

// ─── ProductSkeleton ──────────────────────────────────────────────────────────

function ProductSkeleton() {
  return (
    <div className="rounded-lg bg-card border border-border overflow-hidden">
      <Skeleton className="aspect-square w-full bg-muted/60" />
      <div className="p-4 flex flex-col gap-2">
        <Skeleton className="h-3 w-16 bg-muted/60" />
        <Skeleton className="h-4 w-full bg-muted/60" />
        <Skeleton className="h-3 w-24 bg-muted/60" />
        <Skeleton className="h-8 w-full bg-muted/60 mt-2" />
      </div>
    </div>
  );
}

// ─── ActiveFilterBadge ────────────────────────────────────────────────────────

function ActiveFilterBadge({ label, onRemove, id }: ActiveFilter) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-display font-medium bg-primary/15 text-primary border border-primary/25 transition-smooth"
      data-ocid={`active-filter-${id}`}
    >
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="text-primary/60 hover:text-primary transition-colors-fast rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <X size={12} />
      </button>
    </span>
  );
}

// ─── Search param shape (matches validateSearch in App.tsx) ──────────────────
interface ProductsSearch {
  q: string | undefined;
  category: string | undefined;
  sortBy: string | undefined;
  minPrice: string | undefined;
  maxPrice: string | undefined;
  minRating: string | undefined;
}

export default function ProductsPage() {
  const navigate = useNavigate({ from: "/products" });
  const search = useSearch({ from: "/products" });

  // ── URL-synced state ────────────────────────────────────────────────────────
  const typedSearch = search as ProductsSearch;
  const urlQ = typedSearch.q ?? "";
  const urlCategory = typedSearch.category ?? "";
  const urlSortBy = typedSearch.sortBy ?? "";
  const urlMinPrice = typedSearch.minPrice ?? "";
  const urlMaxPrice = typedSearch.maxPrice ?? "";
  const urlMinRating = typedSearch.minRating ?? "";

  // ── Local state ─────────────────────────────────────────────────────────────
  const [searchInput, setSearchInput] = useState(urlQ);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    urlCategory ? urlCategory.split(",").filter(Boolean) : [],
  );
  const [minPrice, setMinPrice] = useState(urlMinPrice);
  const [maxPrice, setMaxPrice] = useState(urlMaxPrice);
  const [selectedRating, setSelectedRating] = useState<number | null>(
    urlMinRating ? Number(urlMinRating) : null,
  );
  const [sortBy, setSortBy] = useState<string>(urlSortBy || "Newest");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Sync URL → state on external navigation ─────────────────────────────────
  useEffect(() => {
    setSearchInput(urlQ);
  }, [urlQ]);

  // ── Debounced URL sync ───────────────────────────────────────────────────────
  const pushToUrl = useCallback(
    (patch: Partial<ProductsSearch>) => {
      void navigate({
        search: (prev) => {
          const c = prev as ProductsSearch;
          const next = {
            q: c.q,
            category: c.category,
            sortBy: c.sortBy,
            minPrice: c.minPrice,
            maxPrice: c.maxPrice,
            minRating: c.minRating,
          };
          if ("q" in patch) next.q = patch.q;
          if ("category" in patch) next.category = patch.category;
          if ("sortBy" in patch) next.sortBy = patch.sortBy;
          if ("minPrice" in patch) next.minPrice = patch.minPrice;
          if ("maxPrice" in patch) next.maxPrice = patch.maxPrice;
          if ("minRating" in patch) next.minRating = patch.minRating;
          return next;
        },
        replace: true,
      });
    },
    [navigate],
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchInput(value);
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        pushToUrl({ q: value || undefined });
      }, 300);
    },
    [pushToUrl],
  );

  const handleCategoryChange = useCallback(
    (cat: string) => {
      setSelectedCategories((prev) => {
        const next = prev.includes(cat)
          ? prev.filter((c) => c !== cat)
          : [...prev, cat];
        pushToUrl({ category: next.length ? next.join(",") : undefined });
        return next;
      });
    },
    [pushToUrl],
  );

  const handleMinPrice = useCallback(
    (v: string) => {
      setMinPrice(v);
      pushToUrl({ minPrice: v || undefined });
    },
    [pushToUrl],
  );

  const handleMaxPrice = useCallback(
    (v: string) => {
      setMaxPrice(v);
      pushToUrl({ maxPrice: v || undefined });
    },
    [pushToUrl],
  );

  const handleRatingChange = useCallback(
    (r: number | null) => {
      setSelectedRating(r);
      pushToUrl({ minRating: r != null ? String(r) : undefined });
    },
    [pushToUrl],
  );

  const handleSortChange = useCallback(
    (value: string) => {
      setSortBy(value);
      pushToUrl({ sortBy: value !== "Newest" ? value : undefined });
    },
    [pushToUrl],
  );

  const handleClearAll = useCallback(() => {
    setSearchInput("");
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setSelectedRating(null);
    setSortBy("Newest");
    void navigate({
      search: {
        q: undefined,
        category: undefined,
        sortBy: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        minRating: undefined,
      },
      replace: true,
    });
  }, [navigate]);

  // ── Build filter for hook ────────────────────────────────────────────────────
  const filter = useMemo<SearchFilter>(() => {
    const f: SearchFilter = {};
    if (searchInput) f.searchTerm = searchInput;
    if (selectedCategories.length === 1) f.category = selectedCategories[0];
    if (minPrice) f.minPrice = Number(minPrice);
    if (maxPrice) f.maxPrice = Number(maxPrice);
    if (selectedRating != null) f.minRating = selectedRating;
    if (sortBy && sortBy !== "default") f.sortBy = sortBy as SortOrder;
    return f;
  }, [
    searchInput,
    selectedCategories,
    minPrice,
    maxPrice,
    selectedRating,
    sortBy,
  ]);

  const { data: products, isLoading } = useProducts(filter);

  // For multi-category: client-side filter since hook only handles single category
  const displayProducts = useMemo(() => {
    if (!products) return [];
    if (selectedCategories.length <= 1) return products;
    return products.filter((p) => selectedCategories.includes(p.category));
  }, [products, selectedCategories]);

  const totalCount = 8; // total sample products

  // ── Active filter badges ─────────────────────────────────────────────────────
  const activeFilters = useMemo<ActiveFilter[]>(() => {
    const filters: ActiveFilter[] = [];
    if (searchInput) {
      filters.push({
        id: "search",
        label: `"${searchInput}"`,
        onRemove: () => handleSearchChange(""),
      });
    }
    for (const cat of selectedCategories) {
      filters.push({
        id: `cat-${cat}`,
        label: cat,
        onRemove: () => handleCategoryChange(cat),
      });
    }
    if (minPrice) {
      filters.push({
        id: "min-price",
        label: `Min $${minPrice}`,
        onRemove: () => handleMinPrice(""),
      });
    }
    if (maxPrice) {
      filters.push({
        id: "max-price",
        label: `Max $${maxPrice}`,
        onRemove: () => handleMaxPrice(""),
      });
    }
    if (selectedRating != null) {
      filters.push({
        id: "rating",
        label: `${selectedRating}+ Stars`,
        onRemove: () => handleRatingChange(null),
      });
    }
    return filters;
  }, [
    searchInput,
    selectedCategories,
    minPrice,
    maxPrice,
    selectedRating,
    handleSearchChange,
    handleCategoryChange,
    handleMinPrice,
    handleMaxPrice,
    handleRatingChange,
  ]);

  const filterPanelProps: FilterPanelProps = {
    selectedCategories,
    onCategoryChange: handleCategoryChange,
    minPrice,
    maxPrice,
    onMinPrice: handleMinPrice,
    onMaxPrice: handleMaxPrice,
    selectedRating,
    onRatingChange: handleRatingChange,
    onClearAll: handleClearAll,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-8 lg:py-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-display uppercase tracking-widest text-muted-foreground mb-1">
                TechVault
              </p>
              <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground">
                All Products
              </h1>
            </div>

            {/* Search bar */}
            <div className="relative w-full md:w-80 lg:w-96">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Input
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search products…"
                className="pl-9 bg-secondary border-border h-10 text-sm focus-visible:ring-primary/50"
                data-ocid="search-input"
                aria-label="Search products"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors-fast"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Active filters + sort bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            {/* Mobile filter trigger */}
            <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid="mobile-filter-trigger"
                  className="lg:hidden shrink-0 border-border/60 gap-1.5"
                >
                  <SlidersHorizontal size={14} />
                  Filters
                  {activeFilters.length > 0 && (
                    <span className="ml-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                      {activeFilters.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-72 bg-card border-border overflow-y-auto scrollbar-thin"
                data-ocid="mobile-filter-drawer"
              >
                <SheetHeader className="mb-6">
                  <SheetTitle className="font-display text-foreground flex items-center gap-2">
                    <Filter size={16} />
                    Filters
                  </SheetTitle>
                </SheetHeader>
                <FilterPanel {...filterPanelProps} />
              </SheetContent>
            </Sheet>

            {/* Active filter badges */}
            {activeFilters.map((f) => (
              <ActiveFilterBadge key={f.id} {...f} />
            ))}

            {/* Count */}
            <span
              className="text-xs text-muted-foreground ml-1 shrink-0"
              data-ocid="product-count"
              aria-live="polite"
            >
              {isLoading
                ? "Loading…"
                : `Showing ${displayProducts.length} of ${totalCount} products`}
            </span>
          </div>

          {/* Sort dropdown */}
          <Select
            value={sortBy}
            onValueChange={handleSortChange}
            data-ocid="sort-select"
          >
            <SelectTrigger
              className="w-full sm:w-48 bg-secondary border-border h-9 text-sm shrink-0"
              data-ocid="sort-trigger"
            >
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {DISPLAY_SORT.map((opt) => (
                <SelectItem
                  key={opt.value}
                  value={opt.value}
                  className="text-sm"
                >
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Main layout */}
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside
            className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0"
            aria-label="Product filters"
            data-ocid="filter-sidebar"
          >
            <div className="sticky top-24 bg-card rounded-lg border border-border p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-display font-semibold text-foreground flex items-center gap-1.5">
                  <Filter size={14} />
                  Filters
                </h2>
                {activeFilters.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-xs text-primary hover:text-primary/80 transition-colors-fast"
                    data-ocid="sidebar-clear-all"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <FilterPanel {...filterPanelProps} />
            </div>
          </aside>

          {/* Product grid */}
          <main className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
                {Array.from({ length: 6 }, (_, i) => `skeleton-${i}`).map(
                  (id) => (
                    <ProductSkeleton key={id} />
                  ),
                )}
              </div>
            ) : displayProducts.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-24 gap-4 text-center"
                data-ocid="empty-state"
              >
                <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
                  <Search size={28} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground text-lg mb-1">
                    No products found
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Try adjusting your filters or search term.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearAll}
                  data-ocid="empty-state-clear"
                  className="border-border/60 gap-1.5 mt-1"
                >
                  <X size={14} />
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5"
                data-ocid="products-grid"
              >
                {displayProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
