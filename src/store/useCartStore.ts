import { create } from 'zustand';
import apiClient from '../api/apiClient';

interface CartItem {
    id: string | number;
    product_id: string;
    skuId?: string;
    title: string;
    price: number;
    quantity: number;
    image_url: string;
    seller_id?: string;
    provider?: string;
}

interface CartState {
    items: CartItem[];
    loading: boolean;
    fetchCart: () => Promise<void>;
    addItem: (item: Omit<CartItem, 'id'>) => Promise<void>;
    removeItem: (itemId: string | number) => Promise<void>;
    updateQuantity: (itemId: string | number, quantity: number) => Promise<void>;
    clearCart: () => void;
    getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    loading: false,

    fetchCart: async () => {
        set({ loading: true });
        try {
            const response = await apiClient.get('/get-user-basket');
            // Map backend data to our CartItem interface if necessary
            set({ items: response.data.items || [] });
        } catch (error) {
            console.error('Failed to fetch cart:', error);
        } finally {
            set({ loading: false });
        }
    },

    addItem: async (item) => {
        try {
            await apiClient.post('/user-basket', { items: [item] });
            await get().fetchCart();
        } catch (error) {
            console.error('Failed to add item to cart:', error);
        }
    },

    removeItem: async (itemId) => {
        try {
            await apiClient.delete('/remove', { data: { itemIds: [itemId] } });
            await get().fetchCart();
        } catch (error) {
            console.error('Failed to remove item from cart:', error);
        }
    },

    updateQuantity: async (itemId, quantity) => {
        try {
            await apiClient.put('/add', { itemId, quantity });
            await get().fetchCart();
        } catch (error) {
            console.error('Failed to update quantity:', error);
        }
    },

    clearCart: () => set({ items: [] }),

    getTotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
}));
