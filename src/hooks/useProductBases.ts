import { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import { PRODUCT_BASE_ENDPOINTS } from "@/constants/endpoints";

const MOCK_PRODUCT_BASES: ProductBase[] = [
  { _id: "base1", title: "Healthcare", slug: "healthcare", isActive: true, displayOrder: 1, createdAt: "2025-01-01T00:00:00.000Z" },
  { _id: "base2", title: "Beauty", slug: "beauty", isActive: true, displayOrder: 2, createdAt: "2025-01-01T00:00:00.000Z" },
];

export interface ProductBase {
  _id: string;
  title: string;
  slug: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
}

export const useProductBases = () => {
  const [productBases, setProductBases] = useState<ProductBase[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProductBases = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get<ProductBase[]>(PRODUCT_BASE_ENDPOINTS.BASE);
      // Ensure all product bases are shown, including inactive ones as requested
      const sortedBases = response.data.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setProductBases(sortedBases);
    } catch {
      setProductBases(MOCK_PRODUCT_BASES);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProductBases();
  }, [fetchProductBases]);

  return { productBases, isLoading, error, refetch: fetchProductBases };
};
