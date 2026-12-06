export type Lang = "ar" | "en";
export type Bi = { ar: string; en: string };

export interface Category {
  id: string;
  icon: string;
  order: number;
  nav: boolean; // يظهر في شريط الروابط العلوي
  title: Bi;
  description: Bi;
}

export interface Article {
  id: string;
  categoryId: string;
  order: number;
  updatedAt: string;
  title: Bi;
  body: Bi; // HTML
}

export interface Settings {
  siteName: string;
  heroTitle: Bi;
  footerText: Bi;
  whatsappUrl: string;
  websiteUrl: string;
  privacyUrl: string;
}
