import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, Size } from '@/lib/constants'

export interface CartItem extends Product {
    quantity: number
    size: Size | string
    color?: string
}

interface AppState {
    cart: CartItem[]
    favorites: string[]
    isCartOpen: boolean
    addToCart: (product: Product, size?: Size | string, color?: string) => boolean
    removeFromCart: (productId: string, size?: string, color?: string) => void
    updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void
    toggleFavorite: (productId: string) => void
    clearCart: () => void
    setIsCartOpen: (isOpen: boolean) => void
    itemCount: () => number
    total: () => number
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            cart: [],
            favorites: [],
            isCartOpen: false,

            addToCart: (product, size = 'M', color) => {
                const lines = get().cart.filter((item) => item.id === product.id)
                const used = lines.reduce((acc, item) => acc + item.quantity, 0)
                if (used >= product.stock) return false
                const existing = lines.find(
                    (item) => item.size === size && item.color === color,
                )

                set((state) => {
                    if (existing) {
                        return {
                            cart: state.cart.map((item) =>
                                item.id === product.id &&
                                item.size === size &&
                                item.color === color
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item,
                            ),
                        }
                    }
                    return {
                        cart: [...state.cart, { ...product, quantity: 1, size, color }],
                    }
                })
                return true
            },

            removeFromCart: (productId, size, color) =>
                set((state) => ({
                    cart: state.cart.filter((item) => {
                        if (item.id !== productId) return true
                        if (size !== undefined && item.size !== size) return true
                        if (color !== undefined && item.color !== color) return true
                        return false
                    }),
                })),

            updateQuantity: (productId, quantity, size, color) =>
                set((state) => {
                    const line = state.cart.find(
                        (item) =>
                            item.id === productId &&
                            (size === undefined || item.size === size) &&
                            (color === undefined || item.color === color),
                    )
                    if (!line) return state
                    const others = state.cart
                        .filter(
                            (item) =>
                                item.id === productId &&
                                !(item.size === line.size && item.color === line.color),
                        )
                        .reduce((acc, item) => acc + item.quantity, 0)
                    const next = Math.min(line.stock - others, Math.max(1, quantity))
                    return {
                        cart: state.cart.map((item) =>
                            item.id === line.id &&
                            item.size === line.size &&
                            item.color === line.color
                                ? { ...item, quantity: next }
                                : item,
                        ),
                    }
                }),

            toggleFavorite: (productId) =>
                set((state) => ({
                    favorites: state.favorites.includes(productId)
                        ? state.favorites.filter((id) => id !== productId)
                        : [...state.favorites, productId],
                })),

            clearCart: () => set({ cart: [] }),
            setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
            itemCount: () => get().cart.reduce((acc, item) => acc + item.quantity, 0),
            total: () =>
                get().cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
        }),
        {
            name: 'kary-storage',
            partialize: (state) => ({
                cart: state.cart,
                favorites: state.favorites,
            }),
            merge: (persisted, current) => {
                const saved = (persisted ?? {}) as Partial<AppState>
                return {
                    ...current,
                    cart: (saved.cart ?? []).map((item) => ({
                        ...item,
                        size: item.size ?? 'M',
                    })),
                    favorites: saved.favorites ?? [],
                }
            },
        },
    ),
)
