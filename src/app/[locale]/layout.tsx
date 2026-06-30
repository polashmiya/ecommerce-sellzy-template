import type { Metadata } from "next";
import { Public_Sans, Urbanist } from "next/font/google";
import "../globals.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Header from "@/components/common/header/Header";
import Footer from "@/components/common/footer/Footer";
import { Toaster } from "@/components/ui/sonner";
import ComparePopup from "@/components/common/ComparePopup";
import UrlMessageHandler from "@/components/common/UrlMessageHandler";

export const metadata: Metadata = {
  title: {
    template: "Managerium | %s",
    default: "Managerium",
  },
  description: "Managerium - Multipurpose eCommerce",
};

export async function generateStaticParams() {
  return [
    { locale: "en" },
    { locale: "de" },
    { locale: "fr" },
    { locale: "it" },
    { locale: "en-SG" },
  ];
}

import api from "@/lib/api";
import { MENU_ENDPOINTS, CATEGORY_ENDPOINTS, CURRENCY_ENDPOINTS } from "@/constants/endpoints";
import CurrencyProvider from "@/components/common/CurrencyProvider";
import { MOCK_MENUS, MOCK_CATEGORY_TREE } from "@/lib/mockData";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Pre-fetch Header Data (Menus, Category Tree, Currencies) for "Instant" Render
  const [menusRes, categoriesRes, currenciesRes, messages] = await Promise.all([
    api.get(MENU_ENDPOINTS.PUBLIC, { next: { revalidate: 600 } }).catch(() => ({ data: MOCK_MENUS })),
    api.get(CATEGORY_ENDPOINTS.TREE, { next: { revalidate: 600 } }).catch(() => ({ data: MOCK_CATEGORY_TREE })),
    api
      .get(CURRENCY_ENDPOINTS.BASE, { next: { revalidate: 600 } })
      .catch(() => ({ data: { data: [] } })),
    getMessages(),
  ]);

  const initialMenus = menusRes.data || MOCK_MENUS;
  const initialCategoryTree = categoriesRes.data || MOCK_CATEGORY_TREE;
  const initialCurrencies = (currenciesRes.data as any)?.data || [];

  return (
    <html
      lang={locale}
      className={`${publicSans.variable} ${urbanist.variable}`}
    >
      <head></head>
      <body className="w-full overflow-x-hidden" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <CurrencyProvider initialCurrencies={initialCurrencies}>
            <UrlMessageHandler />
            <Header
              initialMenus={initialMenus}
              initialCategoryTree={initialCategoryTree}
            />
            {children}
            <Footer />
            <ComparePopup />
          </CurrencyProvider>
        </NextIntlClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
