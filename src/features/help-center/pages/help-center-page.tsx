"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search, X } from "lucide-react";

import { useTranslation } from "@/i18n/use-translation";

import {
  HELP_CATEGORIES,
  POPULAR_ARTICLES,
  type HelpCategoryId,
} from "../data/help-center-data";

export function HelpCenterPage() {
  const { t, language } = useTranslation();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<HelpCategoryId | null>(
    null,
  );
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null);

  const isArabic = language === "ar";
  const normalizedSearch = search.trim().toLocaleLowerCase();

  const filteredCategories = useMemo(() => {
    return HELP_CATEGORIES.filter((category) => {
      const matchesCategory =
        activeCategory === null || activeCategory === category.id;

      const title = t(category.titleKey);
      const description = t(category.descriptionKey);

      const matchesSearch =
        !normalizedSearch ||
        title.toLocaleLowerCase().includes(normalizedSearch) ||
        description.toLocaleLowerCase().includes(normalizedSearch) ||
        POPULAR_ARTICLES.some((article) => {
          if (article.category !== category.id) {
            return false;
          }

          return (
            t(article.titleKey)
              .toLocaleLowerCase()
              .includes(normalizedSearch) ||
            t(article.answerKey).toLocaleLowerCase().includes(normalizedSearch)
          );
        });

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedSearch, t]);

  const filteredArticles = useMemo(() => {
    return POPULAR_ARTICLES.filter((article) => {
      const matchesCategory =
        activeCategory === null || article.category === activeCategory;

      const title = t(article.titleKey);
      const answer = t(article.answerKey);

      const matchesSearch =
        !normalizedSearch ||
        title.toLocaleLowerCase().includes(normalizedSearch) ||
        answer.toLocaleLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedSearch, t]);

  function handleCategorySelect(category: HelpCategoryId) {
    setActiveCategory((current) => (current === category ? null : category));
    setExpandedArticle(null);
  }

  function clearFilters() {
    setSearch("");
    setActiveCategory(null);
    setExpandedArticle(null);
  }

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-full bg-background text-foreground"
    >
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-500/5 via-background to-blue-500/15 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-600 dark:text-violet-300">
              {t("helpCenter.hero.eyebrow")}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              {t("helpCenter.hero.title")}
            </h1>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              {t("helpCenter.hero.description")}
            </p>

            {/* Search */}
            <div className="mt-7 flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-sm transition-colors focus-within:border-primary">
              <Search
                className="size-5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setExpandedArticle(null);
                }}
                placeholder={t("helpCenter.hero.searchPlaceholder")}
                aria-label={t("helpCenter.hero.searchPlaceholder")}
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label={t("helpCenter.clearFilters")}
                  className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category) => {
              const Icon = category.icon;

              const isSelected = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategorySelect(category.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-40 flex-col items-start rounded-2xl border bg-card p-5 text-start transition-all hover:-translate-y-0.5 hover:shadow-md ${
                    isSelected
                      ? "border-primary ring-2 ring-primary/15"
                      : "border-transparent hover:border-border"
                  }`}
                >
                  <span
                    className={`flex size-9 items-center justify-center rounded-xl ${category.iconClass}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <span className="mt-4 text-sm font-bold text-foreground">
                    {t(category.titleKey)}
                  </span>

                  <span className="mt-2 text-xs leading-5 text-muted-foreground">
                    {t(category.descriptionKey)}
                  </span>

                  <span className="mt-2 text-xs font-medium text-blue-500">
                    {t(category.countKey)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular articles */}
      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-5">
          <div className="mb-7 flex flex-wrap items-center justify-center gap-4">
            <h2 className="text-center text-2xl font-bold tracking-tight">
              {t("helpCenter.mostRead")}
            </h2>

            {(search || activeCategory) && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline"
              >
                {t("helpCenter.clearFilters")}
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {filteredArticles.length > 0 ? (
            <div className="space-y-3">
              {filteredArticles.map((article) => {
                const isExpanded = expandedArticle === article.id;

                return (
                  <article
                    key={article.id}
                    className="overflow-hidden rounded-2xl bg-muted transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedArticle((current) =>
                          current === article.id ? null : article.id,
                        )
                      }
                      aria-expanded={isExpanded}
                      className="flex min-h-14 w-full items-center gap-3 px-5 py-4 text-start"
                    >
                      <span className="flex size-5 shrink-0 items-center justify-center rounded border border-muted-foreground/50 text-[8px] font-bold text-muted-foreground">
                        AI
                      </span>

                      <span className="flex-1 text-sm font-medium text-foreground">
                        {t(article.titleKey)}
                      </span>

                      {isExpanded ? (
                        <ChevronDown
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowRight
                          className={`size-4 shrink-0 ${
                            isArabic ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="border-t border-border/60 px-5 py-4">
                        <p className="text-sm leading-7 text-muted-foreground">
                          {t(article.answerKey)}
                        </p>

                        <span className="mt-3 inline-block text-xs font-semibold text-primary">
                          {t(
                            HELP_CATEGORIES.find(
                              (category) => category.id === article.category,
                            )!.titleKey,
                          )}
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border px-5 py-12 text-center">
              <Search className="mx-auto mb-4 size-8 text-muted-foreground" />

              <h3 className="text-base font-semibold">
                {t("helpCenter.noResults")}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {t("helpCenter.noResultsDescription")}
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-primary hover:underline"
              >
                {t("helpCenter.clearFilters")}
              </button>
            </div>
          )}

          {/* Support */}
          <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-border bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-bold">
                {t("helpCenter.contactTitle")}
              </h3>

              <p className="mt-2 text-xs text-muted-foreground">
                {t("helpCenter.contactDescription")}
              </p>
            </div>

            <a
              href="/contact"
              className="button-base button-primary button-size-40 w-full sm:w-auto"
            >
              {t("helpCenter.contactButton")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
