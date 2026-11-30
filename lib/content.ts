import "server-only";
import { cache } from "react";
import type { Article, Bi, Category, Lang } from "./types";

const DEFAULT_SUPPORT_DOCS_URL = "https://support.hrwhats.com/api/support/docs";

interface SupportContent {
  categories: {
    id: string;
    icon: Category["icon"];
    order: number;
    nav: boolean;
    title_ar: string;
    title_en: string;
    desc_ar: string;
    desc_en: string;
  }[];
  articles: {
    id: string;
    category_id: string;
    sort_order: number;
    updated_at: string;
    title_ar: string;
    title_en: string;
    body_ar: string;
    body_en: string;
  }[];
  settings: {
    site_name: string;
    hero_ar: string;
    hero_en: string;
    footer_ar: string;
    footer_en: string;
    whatsapp_url: string;
    website_url: string;
    privacy_url: string;
  };
}

export const getContent = cache(async () => {
  const response = await fetch(process.env.SUPPORT_DOCS_URL || DEFAULT_SUPPORT_DOCS_URL, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) throw new Error(`Support docs returned HTTP ${response.status}`);

  const { categories, articles, settings } = (await response.json()) as SupportContent;
  return {
    categories: categories.map((category): Category => ({
      id: category.id,
      icon: category.icon,
      order: category.order,
      nav: category.nav,
      title: { ar: category.title_ar, en: category.title_en },
      description: { ar: category.desc_ar, en: category.desc_en },
    })),
    articles: articles.map((article): Article => ({
      id: article.id,
      categoryId: article.category_id,
      order: article.sort_order,
      updatedAt: article.updated_at.replace(
        /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}(?:\.\d+)?)$/,
        "$1T$2Z",
      ),
      title: { ar: article.title_ar, en: article.title_en },
      body: { ar: article.body_ar, en: article.body_en },
    })),
    settings: {
      siteName: settings.site_name,
      heroTitle: { ar: settings.hero_ar, en: settings.hero_en },
      footerText: { ar: settings.footer_ar, en: settings.footer_en },
      whatsappUrl: settings.whatsapp_url,
      websiteUrl: settings.website_url,
      privacyUrl: settings.privacy_url,
    },
  };
});

export async function getCategories() {
  return (await getContent()).categories;
}

export async function getCategory(id: string) {
  return (await getCategories()).find((category) => category.id === id) ?? null;
}

export async function getArticles({ categoryId }: { categoryId?: string } = {}) {
  const { articles } = await getContent();
  return categoryId ? articles.filter((article) => article.categoryId === categoryId) : articles;
}

export async function getArticle(id: string) {
  return (await getArticles()).find((article) => article.id === id) ?? null;
}

export async function getSettings() {
  return (await getContent()).settings;
}

export function pick(b: Bi, lang: Lang): string {
  return b[lang]?.trim() ? b[lang] : b[lang === "ar" ? "en" : "ar"];
}
