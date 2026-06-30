import { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import { CATEGORY_ENDPOINTS } from "@/constants/endpoints";
import { MOCK_CATEGORY_TREE } from "@/lib/mockData";

export interface CategoryTreeNode {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  parent: string | null;
  path: string;
  level: number;
  order: number;
  isActive: boolean;
  isFavorite: boolean;
  productCount: number;
  children: CategoryTreeNode[];
  createdAt: string;
  updatedAt: string;
}

export const useCategoryTree = (initialTree: CategoryTreeNode[] = []) => {
  const [tree, setTree] = useState<CategoryTreeNode[]>(
    initialTree.length > 0 ? initialTree : (MOCK_CATEGORY_TREE as CategoryTreeNode[]),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTree = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get<CategoryTreeNode[]>(
        CATEGORY_ENDPOINTS.TREE,
      );
      setTree(response.data || []);
    } catch {
      setTree(MOCK_CATEGORY_TREE as CategoryTreeNode[]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Only fetch from API if no initial data was provided
  useEffect(() => {
    if (initialTree.length === 0) {
      fetchTree();
    }
  }, [fetchTree, initialTree.length]);

  return { tree, isLoading, error, refetch: fetchTree };
};
