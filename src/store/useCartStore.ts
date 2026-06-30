import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/components/common/products/ProductCard";
import { calculateCartTotals } from "@/lib/priceUtils";
import Cookies from "js-cookie";
import api, { API_ENDPOINTS } from "@/lib/api";

export interface CartItem {
  id: string | number;
  product: Product;
  quantity: number;
  color?: any;
  size?: any;
}

interface CartStore {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number, color?: any, size?: any) => void;
  removeFromCart: (cartItemId: string | number) => void;
  updateQuantity: (cartItemId: string | number, quantity: number) => void;
  clearCart: () => void;
  setCartItems: (items: CartItem[]) => void;
  getSubtotal: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cartItems: [],

      setCartItems: (items) => set({ cartItems: items }),

      addToCart: (product, quantity = 1, color, size) => {
        const pId = (product as any)._id || product.id;
        const pseudoId = `${pId}-${color?._id || "default"}-${size?._id || "default"}`;

        // Optimistic UI update — always works, no login required
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) =>
              item.id === pseudoId ||
              (item.product._id === pId &&
                item.color?._id === color?._id &&
                item.size?._id === size?._id),
          );
          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === existingItem.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }
          return {
            cartItems: [
              ...state.cartItems,
              { id: pseudoId, product, quantity, color, size },
            ],
          };
        });

        // Backend sync only when logged in
        if (Cookies.get("token")) {
          api
            .post(API_ENDPOINTS.CART.BASE, {
              productId: pId,
              quantity,
              ...(color && { colorId: color._id }),
              ...(size && { sizeId: size._id }),
            })
            .catch(() => {});
        }
      },

      removeFromCart: (cartItemId) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== cartItemId),
        }));

        if (Cookies.get("token")) {
          api
            .delete(`${API_ENDPOINTS.CART.BASE}/${cartItemId}`)
            .catch(() => {});
        }
      },

      updateQuantity: (cartItemId, quantity) => {
        const newQuantity = Math.max(1, quantity);
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === cartItemId ? { ...item, quantity: newQuantity } : item,
          ),
        }));

        if (Cookies.get("token")) {
          api
            .put(API_ENDPOINTS.CART.BASE, { cartItemId, quantity: newQuantity })
            .catch(() => {});
        }
      },

      clearCart: () => {
        set({ cartItems: [] });
        if (Cookies.get("token")) {
          api.delete(API_ENDPOINTS.CART.BASE).catch(() => {});
        }
      },

      getSubtotal: () => {
        const { subtotalDiscounted } = calculateCartTotals(get().cartItems);
        return subtotalDiscounted;
      },

      getTotalItems: () => {
        return get().cartItems.reduce(
          (total, item) => total + item.quantity,
          0,
        );
      },
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({
        cartItems: state.cartItems.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          color: item.color ? { _id: item.color._id } : undefined,
          size: item.size ? { _id: item.size._id } : undefined,
          product: { _id: (item.product as any)._id || item.product.id },
        })),
      }),
    },
  ),
);
