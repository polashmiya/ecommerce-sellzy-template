import { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import { PRODUCT_TYPE_ENDPOINTS } from "@/constants/endpoints";
import { MOCK_PRODUCT_TYPES } from "@/lib/mockData";

export interface ProductType {
  _id: string;
  name: string;
  slug: string;
  title?: string;
  description?: string;
  banner?: string;
  bannerImages?: string[];
  isActive: boolean;
  displayOrder: number;
  bgColor?: string;
  productBasesBg?: Record<string, string>;
  bannerPages?: string[];
  createdAt: string;
  updatedAt: string;
}

export const useProductTypes = (pageSlug?: string) => {
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProductTypes = useCallback(async () => {
    setIsLoading(true);
    try {
      const url = pageSlug
        ? `${PRODUCT_TYPE_ENDPOINTS.BASE}?page=${pageSlug}`
        : PRODUCT_TYPE_ENDPOINTS.BASE;
      const response = await api.get<ProductType[]>(url);
      setProductTypes(response.data);
    } catch {
      setProductTypes(MOCK_PRODUCT_TYPES);
    } finally {
      setIsLoading(false);
    }
  }, [pageSlug]);

  useEffect(() => {
    fetchProductTypes();
  }, [fetchProductTypes]);

  return { productTypes, isLoading, error, refetch: fetchProductTypes };
};
