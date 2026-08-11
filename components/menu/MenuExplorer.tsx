"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useDeferredValue, useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import {
  formatPrice,
  menu,
  menuCategories,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";

type Filter = "All" | MenuCategory;

function matches(item: MenuItem, q: string): boolean {
  const query = q.trim().toLowerCase();
  if (!query) return true;
  return (
    item.name.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    (item.description?.toLowerCase().includes(query) ?? false)
  );
}

export function MenuExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    return menu.filter(
      (item) =>
        (filter === "All" || item.category === filter) &&
        matches(item, deferredQuery)
    );
  }, [filter, deferredQuery]);

  /** Group results by category (preserving canonical order). */
  const grouped = useMemo(() => {
    const map = new Map<MenuCategory, MenuItem[]>();
    for (const cat of menuCategories) {
      const items = filtered.filter((i) => i.category === cat);
      if (items.length) map.set(cat, items);
    }
    return map;
  }, [filtered]);

  const activeFilters: Filter[] = ["All", ...menuCategories];

  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Menu"
          title="Everything the kitchen makes"
          description="Search or browse by category — prices in Pakistani Rupees."
          align="center"
        />

        {/* Search */}
        <div className="mx-auto mt-12 max-w-xl">
          <label htmlFor="menu-search" className="sr-only">
            Search dishes
          </label>
          <div className="group relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="pointer-events-none absolute left-5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-cream-200/50 transition-colors group-focus-within:text-brass-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="menu-search"
              type="search"
              placeholder="Search dishes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-13 w-full rounded-full border border-cream-100/15 bg-char-850 py-3.5 pl-13 pr-6 text-cream-50 placeholder:text-cream-200/40 transition-all duration-300 focus:border-brass-400/60 focus:bg-char-800 focus:outline-none"
            />
          </div>
        </div>

        {/* Category chips */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar sticky top-16 z-30 -mx-5 mt-8 flex gap-2 overflow-x-auto bg-char-900/85 px-5 py-3 backdrop-blur-lg sm:-mx-8 sm:px-8 lg:flex-wrap lg:justify-center lg:overflow-visible"
        >
          {activeFilters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer rounded-full border px-5 text-sm font-medium transition-all duration-250",
                filter === f
                  ? "border-brass-400 bg-brass-400 text-char-950"
                  : "border-cream-100/15 text-cream-200/75 hover:border-brass-400/50 hover:text-cream-50"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mt-10 min-h-[300px]">
          <AnimatePresence mode="wait">
            {grouped.size === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="py-20 text-center"
              >
                <p className="font-display text-2xl text-cream-50">
                  No dishes found
                </p>
                <p className="mt-2 text-cream-200/60">Try another search.</p>
                <button
                  onClick={() => {
                    setQuery("");
                    setFilter("All");
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-brass-400/50 px-6 py-2.5 text-sm font-semibold text-brass-300 transition-colors hover:bg-brass-400/10"
                >
                  Clear search
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${filter}-${deferredQuery}`}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-14"
              >
                {[...grouped.entries()].map(([category, items]) => (
                  <div key={category}>
                    <div className="flex items-center gap-5">
                      <h3 className="font-display text-2xl text-cream-50">
                        {category}
                      </h3>
                      <div className="divider-brass flex-1" />
                      <span className="text-xs uppercase tracking-[0.2em] text-cream-200/40">
                        {items.length} {items.length === 1 ? "item" : "items"}
                      </span>
                    </div>

                    <ul className="mt-5 grid gap-x-12 lg:grid-cols-2">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="group flex items-baseline gap-3 border-b border-cream-100/8 py-3.5"
                        >
                          <div className="min-w-0">
                            <span className="font-medium text-cream-100 transition-colors duration-200 group-hover:text-brass-300">
                              {item.name}
                            </span>
                            {item.special && (
                              <span className="ml-2 inline-block align-middle rounded-full bg-brass-400/15 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.15em] text-brass-300">
                                Special
                              </span>
                            )}
                            {item.serving && (
                              <span className="ml-2 text-xs text-cream-200/50">
                                {item.serving}
                              </span>
                            )}
                          </div>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-cream-100/15"
                          />
                          {item.price !== null && (
                            <span className="whitespace-nowrap font-semibold text-brass-300">
                              {formatPrice(item.price)}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-12 text-center text-sm text-cream-200/45">
          Prices for items not listed are available at the restaurant.
        </p>
      </div>
    </section>
  );
}
