import apiClient from './apiClient';

export const orderService = {
    createOrder: async (orderData: {
        items: any[];
        total_price: number;
        delivery_china: number;
    }) => {
        const response = await apiClient.post('/orders', orderData);
        return response.data;
    },
    getUserOrders: async () => {
        const response = await apiClient.get('/get-orders');
        return response.data;
    },
    getOrderDetails: async (orderId: string | number) => {
        const response = await apiClient.get('/get-order', {
            params: { orderId },
        });
        return response.data;
    },
    addPaymentCheck: async (formData: FormData) => {
        const response = await apiClient.post('/add-check', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
};
