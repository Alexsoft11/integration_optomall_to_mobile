import apiClient from './apiClient';

export const authService = {
    login: async (credentials: any) => {
        const response = await apiClient.post('/login', credentials);
        return response.data;
    },
    register: async (data: any) => {
        const response = await apiClient.post('/register', data);
        return response.data;
    },
    getMe: async () => {
        const response = await apiClient.get('/user-get-data');
        return response.data;
    },
    sendOtp: async (phone: string) => {
        const response = await apiClient.post('/send-otp', { phone });
        return response.data;
    },
    verifyOtp: async (phone: string, otp: string) => {
        const response = await apiClient.post('/verify-otp', { phone, otp });
        return response.data;
    },
};
