import "server-only";
import { cache } from "react";
import type { Article, Bi, Category, Lang, Settings } from "./types";

type SupportContent = {
  categories: {
    id: string; icon: Category["icon"]; order: number; nav: boolean;
    title_ar: string; title_en: string; desc_ar: string; desc_en: string;
  }[];
  articles: {
    id: string; category_id: string; sort_order: number; updated_at: string;
    title_ar: string; title_en: string; body_ar: string; body_en: string;
  }[];
  settings: {
    site_name: string; hero_ar: string; hero_en: string; footer_ar: string;
    footer_en: string; whatsapp_url: string; website_url: string; privacy_url: string;
  };
};

const getContent = cache(async () => {
  const supportUrl = process.env.SUPPORT_API_URL || "https://support.hrwhats.com";
  const response = await fetch(new URL("/api/support/docs", supportUrl), {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Support Docs API returned HTTP " + response.status);

  const { categories, articles, settings } = (await response.json()) as SupportContent;
  return {
    categories: categories.map((row): Category => ({
      id: row.id,
      icon: row.icon,
      order: row.order,
      nav: row.nav,
      title: { ar: row.title_ar, en: row.title_en },
      description: { ar: row.desc_ar, en: row.desc_en },
    })),
    articles: articles.map((row): Article => ({
      id: row.id,
      categoryId: row.category_id,
      order: row.sort_order,
      published: true,
      updatedAt: row.updated_at,
      title: { ar: row.title_ar, en: row.title_en },
      body: { ar: row.body_ar, en: row.body_en },
    })),
    settings: {
      siteName: settings.site_name,
      heroTitle: { ar: settings.hero_ar, en: settings.hero_en },
      footerText: { ar: settings.footer_ar, en: settings.footer_en },
      whatsappUrl: settings.whatsapp_url,
      websiteUrl: settings.website_url,
      privacyUrl: settings.privacy_url,
    } satisfies Settings,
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

export function pick(value: Bi, lang: Lang) {
  return value[lang]?.trim() ? value[lang] : value[lang === "ar" ? "en" : "ar"];
}
