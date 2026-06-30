import { useState, useEffect } from "react";
import { NavItem } from "@/constants/data";
import api from "@/lib/api";
import { MENU_ENDPOINTS } from "@/constants/endpoints";
import { MOCK_MENUS } from "@/lib/mockData";

export const useMenus = (initialMenus: NavItem[] = []) => {
  const [menus, setMenus] = useState<NavItem[]>(initialMenus);
  const [isLoading, setIsLoading] = useState(initialMenus.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialMenus.length > 0) return;

    const fetchMenus = async () => {
      try {
        const response = await api.get(MENU_ENDPOINTS.PUBLIC);
        const data = response.data;
        const activeMenus = data
          .filter((menu: NavItem & { isActive: boolean }) => menu.isActive)
          .sort(
            (a: NavItem & { order: number }, b: NavItem & { order: number }) =>
              a.order - b.order,
          );

        setMenus(activeMenus);
      } catch (err: any) {
        setMenus(MOCK_MENUS as NavItem[]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenus();
  }, [initialMenus.length]);

  return { menus, isLoading, error };
};
