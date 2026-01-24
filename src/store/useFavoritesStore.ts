import { create } from 'zustand';
import apiClient from '../api/apiClient';

interface FavoritesState {
    likedIds: string[];
    likedProducts: any[];
    loading: boolean;
    fetchFavorites: () => Promise<void>;
    toggleFavorite: (productId: string) => Promise<void>;
    isFavorite: (productId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
    likedIds: [],
    likedProducts: [],
    loading: false,

    fetchFavorites: async () => {
        set({ loading: true });
        try {
            const idsResponse = await apiClient.get('/liked-products-id');
            const productsResponse = await apiClient.get('/liked-products');
            set({
                likedIds: idsResponse.data || [],
                likedProducts: productsResponse.data || []
            });
        } catch (error) {
            console.error('Failed to fetch favorites:', error);
        } finally {
            set({ loading: false });
        }
    },

    toggleFavorite: async (productId) => {
        try {
            await apiClient.post('/liked-product', { product_id: productId });
            await get().fetchFavorites();
        } catch (error) {
            console.error('Failed to toggle favorite:', error);
        }
    },

    isFavorite: (productId) => {
        return get().likedIds.includes(productId);
    },
}));

