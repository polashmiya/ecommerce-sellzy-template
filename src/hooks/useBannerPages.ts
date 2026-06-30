import { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import { BANNER_PAGE_ENDPOINTS } from "@/constants/endpoints";
import { MOCK_BANNER_PAGES } from "@/lib/mockData";

export interface BannerPage {
  _id: string;
  name: string;
  title: string;
  slug: string;
  description?: string;
}

export const useBannerPages = () => {
  const [bannerPages, setBannerPages] = useState<BannerPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBannerPages = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get<BannerPage[]>(BANNER_PAGE_ENDPOINTS.BASE);
      setBannerPages(response.data);
    } catch {
      setBannerPages(MOCK_BANNER_PAGES);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBannerPages();
  }, [fetchBannerPages]);

  return { bannerPages, isLoading, error, refetch: fetchBannerPages };
};
