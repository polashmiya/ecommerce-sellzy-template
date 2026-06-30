import React from "react";
import api from "@/lib/api";
import { ApiProduct } from "@/hooks/useProducts";
import { ProductType } from "@/hooks/useProductTypes";
import { setRequestLocale } from "next-intl/server";
import { PRODUCT_ENDPOINTS, PRODUCT_TYPE_ENDPOINTS } from "@/constants/endpoints";
import BeautyCareProductsClient from "./BeautyCareProductsClient";
import { getMockProductsByType, MOCK_PRODUCT_TYPES } from "@/lib/mockData";

interface BeautyCareProductsProps {
  slug?: string;
  locale: string;
}

/**
 * Server component — fetches "beauty-care-products" products and renders the
 * Beauty Care Products section for the beauty (Home-2) page.
 */
const BeautyCareProducts = async ({
  slug = "beauty-care-products",
  locale,
}: BeautyCareProductsProps) => {
  setRequestLocale(locale);
  let products: ApiProduct[] = [];
  let productType: ProductType | null = null;
  
  try {
    const [productsRes, typeRes] = await Promise.all([
      api.get<{ products: ApiProduct[]; total: number }>(
        `${PRODUCT_ENDPOINTS.BASE}?productTypes=${slug}&productBase=beauty&limit=18`,
      ),
      api.get<ProductType[]>(`${PRODUCT_TYPE_ENDPOINTS.BASE}?slug=${slug}`),
    ]);

    // Inject the specific #ffeff6 pink backplate color requested by the figma design if none is set
    products = productsRes.data.products.map(p => ({
        ...p,
        bg: p.bg || "#ffeff6"
    }));
    
    if (typeRes.data && typeRes.data.length > 0) {
      productType = typeRes.data[0];
    }
  } catch {
    products = getMockProductsByType(slug, 18).map((p) => ({
      ...p,
      bg: p.bg || "#ffeff6",
    }));
    productType = MOCK_PRODUCT_TYPES.find((t) => t.slug === slug) || null;
  }

  if (products.length === 0) return null;

  return <BeautyCareProductsClient products={products} productType={productType} slug={slug} />;
};

export default BeautyCareProducts;
