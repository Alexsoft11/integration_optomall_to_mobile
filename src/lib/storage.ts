
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const storage = {
    async getItem(key: string): Promise<string | null> {
        if (isWeb) {
            if (typeof localStorage !== 'undefined') {
                return localStorage.getItem(key);
            }
            return null;
        }
        return await SecureStore.getItemAsync(key);
    },

    async setItem(key: string, value: string): Promise<void> {
        if (isWeb) {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(key, value);
            }
            return;
        }
        await SecureStore.setItemAsync(key, value);
    },

    async removeItem(key: string): Promise<void> {
        if (isWeb) {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem(key);
            }
            return;
        }
        await SecureStore.deleteItemAsync(key);
    }
};
