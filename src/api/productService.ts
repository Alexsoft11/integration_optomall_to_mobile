import apiClient from './apiClient';

export const productService = {
    getProductsFromTaobao: async (params: any) => {
        const response = await apiClient.get('/products-from-taobao', { params });
        return response.data;
    },
    getProducts: async (params: { query: string, page?: number, productsCount?: number, lang?: string }) => {
        const response = await apiClient.get('/products', { params });
        return response.data;
    },
    getProductDetail: async (productId: string, provider: string = 'taobao') => {
        const response = await apiClient.get('/product-detail-from-taobao', {
            params: { productId, provider },
        });
        return response.data;
    },
    searchProducts: async (q: string, page: number = 1) => {
        const response = await apiClient.get('/search-products-from-taobao', {
            params: { q, page },
        });
        return response.data;
    },
    getProductRatings: async (productId: string) => {
        const response = await apiClient.get('/product-ratings', {
            params: { productId },
        });
        return response.data;
    },
};

